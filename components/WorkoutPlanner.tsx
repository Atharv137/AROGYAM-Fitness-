
import React, { useState } from 'react';
import { getWorkoutPlan, generateExerciseImage } from '../services/geminiService';
import { UserProfile, WorkoutPlan, WorkoutExercise } from '../types';
import { Dumbbell, Loader2, Eye, ShieldCheck, Info } from 'lucide-react';

const WorkoutPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [imgLoading, setImgLoading] = useState<Record<string, boolean>>({});
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    email: 'alex@arogyam.com',
    weight: 70,
    height: 175,
    age: 28,
    gender: 'Male',
    activityLevel: 'Moderate',
    goal: 'Muscle Gain',
    subscription: 'Premium'
  });

  const generatePlan = async () => {
    setLoading(true);
    setPlan(null);
    try {
      const newPlan = await getWorkoutPlan(profile);
      setPlan(newPlan);
      
      newPlan.exercises.forEach(async (ex: WorkoutExercise, index: number) => {
        setImgLoading(prev => ({ ...prev, [ex.name]: true }));
        const imageUrl = await generateExerciseImage(ex.name, ex.instructions);
        setPlan(current => {
          if (!current) return null;
          const updatedExercises = [...current.exercises];
          updatedExercises[index] = { ...updatedExercises[index], imageUrl };
          return { ...current, exercises: updatedExercises };
        });
        setImgLoading(prev => ({ ...prev, [ex.name]: false }));
      });
    } catch (error) {
      console.error(error);
      alert("Failed to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in slide-in-from-bottom duration-500 pb-20">
      <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-2xl shadow-black/20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <h2 className="text-3xl font-black flex items-center gap-4">
            <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20">
              <Dumbbell className="text-emerald-400 w-8 h-8" />
            </div>
            AI Workout Architect
          </h2>
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 bg-slate-950 px-3 py-1.5 rounded-lg uppercase tracking-[0.2em] border border-slate-800">
            <ShieldCheck className="w-4 h-4 text-emerald-500" /> Powered by Gemini Vision
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Fitness Goal</label>
            <select 
              className="w-full p-4 rounded-2xl border border-slate-800 bg-slate-950 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={profile.goal}
              onChange={(e) => setProfile({...profile, goal: e.target.value})}
            >
              <option>Muscle Gain</option>
              <option>Weight Loss</option>
              <option>Endurance</option>
              <option>Flexibility</option>
              <option>Posture Correction</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Activity Level</label>
            <select 
              className="w-full p-4 rounded-2xl border border-slate-800 bg-slate-950 text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              value={profile.activityLevel}
              onChange={(e) => setProfile({...profile, activityLevel: e.target.value})}
            >
              <option>Sedentary</option>
              <option>Moderate</option>
              <option>Very Active</option>
              <option>Athlete</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={generatePlan}
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-4 px-6 rounded-2xl transition-all shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-widest text-sm"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Dumbbell className="w-5 h-5" /> Generate Action Plan</>}
            </button>
          </div>
        </div>

        {plan && (
          <div className="mt-8 pt-8 border-t border-slate-800 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h3 className="text-4xl font-black text-slate-100 tracking-tighter">{plan.title}</h3>
                <div className="flex items-center gap-4 mt-2 text-slate-500">
                   <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest"><Eye className="w-4 h-4" /> Visual Models Ready</p>
                   <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest border-l border-slate-800 pl-4 text-emerald-500">⏱️ {plan.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-500/20">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Trainer Active
              </div>
            </div>

            <div className="grid gap-10">
              {plan.exercises.map((ex, i) => (
                <div key={i} className="group overflow-hidden rounded-[2.5rem] bg-slate-950 border border-slate-800 hover:border-emerald-500/30 transition-all shadow-2xl flex flex-col lg:flex-row">
                  <div className="lg:w-1/3 aspect-square bg-slate-900 relative flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-800">
                    {ex.imageUrl ? (
                      <img 
                        src={ex.imageUrl} 
                        alt={ex.name} 
                        className="w-full h-full object-cover animate-in fade-in zoom-in duration-700 opacity-80 group-hover:opacity-100 transition-opacity" 
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-700 p-8 text-center">
                        {imgLoading[ex.name] ? (
                          <>
                            <Loader2 className="w-10 h-10 animate-spin mb-4 text-emerald-500" />
                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Generating Model...</p>
                          </>
                        ) : (
                          <>
                            <Dumbbell className="w-12 h-12 mb-4 opacity-20" />
                            <p className="text-[10px] font-black uppercase tracking-widest">Awaiting Vision</p>
                          </>
                        )}
                      </div>
                    )}
                    <div className="absolute top-6 left-6 w-10 h-10 rounded-2xl bg-slate-900/80 backdrop-blur-md text-emerald-400 border border-slate-700 flex items-center justify-center font-black text-lg">
                      {i + 1}
                    </div>
                  </div>

                  <div className="flex-1 p-10">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-2">
                      <h4 className="text-3xl font-black text-slate-100 leading-tight">{ex.name}</h4>
                      <div className="flex gap-2">
                         <div className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20 uppercase tracking-widest">
                          {ex.sets} Sets
                        </div>
                        <div className="text-[10px] font-black text-blue-400 bg-blue-500/10 px-4 py-2 rounded-xl border border-blue-500/20 uppercase tracking-widest">
                          {ex.reps}
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-3 flex items-center gap-2">
                          <div className="w-1 h-1 bg-emerald-500 rounded-full"></div> Instructions
                        </h5>
                        <p className="text-slate-400 text-sm leading-relaxed font-medium">{ex.instructions}</p>
                      </div>
                      
                      <div className="flex items-center gap-3 p-4 bg-slate-900 rounded-2xl border border-slate-800">
                        <Info className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <p className="text-xs text-slate-500 font-medium italic">Follow the visual action model to ensure proper form and metabolic efficiency.</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-emerald-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden border border-emerald-500/20">
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h4 className="text-2xl font-black mb-2 text-emerald-400">Recovery Matrix</h4>
                  <p className="text-emerald-100/70 text-sm leading-relaxed font-medium">{plan.recoveryTips}</p>
                </div>
                <button className="whitespace-nowrap bg-emerald-500 text-slate-950 px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-900/50">
                  Mark Session Complete
                </button>
              </div>
              <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-900 rounded-full blur-[100px] opacity-40"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutPlanner;