
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, Mail, Calendar, Ruler, Weight, Target, Zap, Shield, Save, Camera, Edit2 } from 'lucide-react';

interface ProfileProps {
  profile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
}

const Profile: React.FC<ProfileProps> = ({ profile, onSave }) => {
  const [formData, setFormData] = useState<UserProfile>(profile);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setIsEditing(false);
  };

  const InfoRow = ({ icon: Icon, label, value, field, type = "text", options = [] }: any) => (
    <div className="flex flex-col space-y-2">
      <div className="flex items-center gap-2 text-slate-500">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em]">{label}</span>
      </div>
      {isEditing ? (
        options.length > 0 ? (
          <select
            value={(formData as any)[field]}
            onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          >
            {options.map((opt: string) => <option key={opt}>{opt}</option>)}
          </select>
        ) : (
          <input
            type={type}
            value={(formData as any)[field]}
            onChange={(e) => setFormData({ ...formData, [field]: type === "number" ? parseFloat(e.target.value) : e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          />
        )
      ) : (
        <p className="text-slate-100 font-black text-lg tracking-tight">{value}</p>
      )}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto animate-in slide-in-from-bottom duration-500 pb-20">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-5xl font-black text-slate-100 tracking-tighter">Your Profile</h2>
          <p className="text-slate-500 mt-2 font-medium">Authentication and biological baseline parameters.</p>
        </div>
        <button
          onClick={() => isEditing ? handleSubmit({ preventDefault: () => {} } as any) : setIsEditing(true)}
          className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-2xl ${
            isEditing 
              ? 'bg-emerald-600 text-slate-950 shadow-emerald-900/40 hover:bg-emerald-500' 
              : 'bg-slate-900 text-slate-100 border border-slate-800 hover:bg-slate-800'
          }`}
        >
          {isEditing ? <><Save className="w-4 h-4" /> Save Sequence</> : <><Edit2 className="w-4 h-4" /> Modify Profile</>}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[3rem] border border-slate-800 p-12 shadow-3xl flex flex-col items-center text-center relative overflow-hidden">
            <div className="relative mb-8 z-10">
              <div className="w-40 h-40 bg-slate-950 border border-slate-800 rounded-[2.5rem] flex items-center justify-center shadow-inner">
                <User className="w-20 h-20 text-emerald-500/80" />
              </div>
              <button className="absolute -bottom-2 -right-2 p-3 bg-emerald-600 text-slate-950 rounded-2xl shadow-2xl hover:scale-110 transition-transform border-4 border-slate-900">
                <Camera className="w-5 h-5" />
              </button>
            </div>
            <div className="relative z-10">
              <h3 className="text-3xl font-black text-slate-100 tracking-tight">{profile.name}</h3>
              <p className="text-slate-500 font-bold mb-8 uppercase tracking-widest text-xs mt-2">{profile.email}</p>
              <div className="flex items-center gap-3 bg-emerald-500/10 text-emerald-400 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] border border-emerald-500/20 shadow-lg shadow-black/20">
                <Shield className="w-4 h-4" /> {profile.subscription} Account
              </div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.05)_0%,_transparent_60%)] pointer-events-none"></div>
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden border border-slate-800 shadow-2xl">
             <div className="relative z-10">
                <h4 className="font-black text-emerald-400 mb-2 uppercase tracking-[0.4em] text-[10px]">Optimization Score</h4>
                <div className="text-5xl font-black mb-6 tracking-tighter">84%</div>
                <div className="w-full bg-slate-950 border border-slate-800 h-3 rounded-full mb-8 overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[84%] rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Neural processing of current metrics indicates a 12% baseline improvement this cycle.</p>
             </div>
             <div className="absolute -right-16 -bottom-16 w-56 h-56 bg-emerald-500/5 rounded-full blur-[60px]"></div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-10">
          <div className="bg-slate-900 rounded-[3rem] border border-slate-800 p-12 shadow-3xl">
            <h3 className="text-2xl font-black text-slate-100 mb-10 border-b border-slate-800/50 pb-6 flex items-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Biometric Attributes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
              <InfoRow icon={User} label="Identification" value={formData.name} field="name" />
              <InfoRow icon={Mail} label="Access Node" value={formData.email} field="email" type="email" />
              <InfoRow icon={Calendar} label="Biological Age" value={`${formData.age} Years`} field="age" type="number" />
              <InfoRow icon={User} label="Gender Classification" value={formData.gender} field="gender" options={['Male', 'Female', 'Non-binary', 'Other']} />
              <InfoRow icon={Ruler} label="Vertical Stature" value={`${formData.height} cm`} field="height" type="number" />
              <InfoRow icon={Weight} label="Total Mass" value={`${formData.weight} kg`} field="weight" type="number" />
            </div>
          </div>

          <div className="bg-slate-900 rounded-[3rem] border border-slate-800 p-12 shadow-3xl">
            <h3 className="text-2xl font-black text-slate-100 mb-10 border-b border-slate-800/50 pb-6 flex items-center gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full"></div> Optimization Protocols
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
              <InfoRow 
                icon={Target} 
                label="Primary Objective" 
                value={formData.goal} 
                field="goal" 
                options={['Muscle Gain', 'Weight Loss', 'Endurance', 'Flexibility', 'Posture Correction', 'Balanced']} 
              />
              <InfoRow 
                icon={Zap} 
                label="Exertion Level" 
                value={formData.activityLevel} 
                field="activityLevel" 
                options={['Sedentary', 'Moderate', 'Very Active', 'Athlete']} 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
             <div className="bg-slate-950 border border-slate-800 p-8 rounded-[2.5rem] shadow-inner">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-2">Calculated BMR</p>
                <p className="text-3xl font-black text-emerald-400 tracking-tighter">1,840 <span className="text-sm text-slate-700 font-bold uppercase tracking-widest">Kcal</span></p>
             </div>
             <div className="bg-slate-950 border border-slate-800 p-8 rounded-[2.5rem] shadow-inner">
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mb-2">Biometric Index</p>
                <p className="text-3xl font-black text-blue-400 tracking-tighter">{(formData.weight / ((formData.height / 100) ** 2)).toFixed(1)} <span className="text-sm text-slate-700 font-bold uppercase tracking-widest">BMI</span></p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;