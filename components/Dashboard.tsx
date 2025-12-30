
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Activity, Flame, Clock, Heart } from 'lucide-react';

const data = [
  { name: 'Mon', calories: 0, weight: 0 },
  { name: 'Tue', calories: 0, weight: 0 },
  { name: 'Wed', calories: 0, weight: 0 },
  { name: 'Thu', calories: 0, weight: 0 },
  { name: 'Fri', calories: 0, weight: 0 },
  { name: 'Sat', calories: 0, weight: 0 },
  { name: 'Sun', calories: 0, weight: 0 },
];

const StatCard = ({ icon: Icon, label, value, color, iconColor }: any) => (
  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl shadow-black/20 group hover:border-emerald-500/30 transition-all">
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl ${color} flex items-center justify-center`}>
        <Icon className={`w-6 h-6 ${iconColor || 'text-white'}`} />
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-slate-100">{value}</p>
      </div>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header>
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">Welcome back, Health Seeker!</h2>
        <p className="text-slate-400">Initialize your wellness journey to start tracking metrics.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Activity} label="Active Minutes" value="0 min" color="bg-blue-500/10" iconColor="text-blue-400" />
        <StatCard icon={Flame} label="Avg Calories" value="0 kcal" color="bg-orange-500/10" iconColor="text-orange-400" />
        <StatCard icon={Clock} label="Sleep Quality" value="0 hrs" color="bg-indigo-500/10" iconColor="text-indigo-400" />
        <StatCard icon={Heart} label="Heart Rate" value="0 bpm" color="bg-rose-500/10" iconColor="text-rose-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl shadow-black/20">
          <h3 className="text-lg font-bold mb-6 text-slate-200">Weight Progression (kg)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis domain={[0, 100]} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#020617' }}
                  activeDot={{ r: 6 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl shadow-black/20">
          <h3 className="text-lg font-bold mb-6 text-slate-200">Calorie Intake</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid #1e293b', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#f59e0b" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorCal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-emerald-950 rounded-[2.5rem] p-10 text-white relative overflow-hidden border border-emerald-500/20 shadow-2xl shadow-emerald-950/20">
        <div className="relative z-10 max-w-lg">
          <h3 className="text-3xl font-black mb-2">Ready to level up your fitness?</h3>
          <p className="text-emerald-200/80 mb-8 leading-relaxed">Ask our AI coach to build you a specialized 4-week program based on your current progress.</p>
          <button className="bg-emerald-500 text-slate-950 px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 active:scale-95">
            Start AI Consultation
          </button>
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500 rounded-full -translate-y-1/2 translate-x-1/2 opacity-10 blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-500 rounded-full translate-y-1/2 -translate-x-1/2 opacity-10 blur-[60px]"></div>
      </div>
    </div>
  );
};

export default Dashboard;
