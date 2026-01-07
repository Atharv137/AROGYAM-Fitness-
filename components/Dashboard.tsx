
import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { Activity, Flame, Clock, Heart, ArrowUpRight, Plus } from 'lucide-react';

const data = [
  { name: 'Mon', calories: 1200, weight: 75.2 },
  { name: 'Tue', calories: 1800, weight: 75.0 },
  { name: 'Wed', calories: 2100, weight: 74.8 },
  { name: 'Thu', calories: 1500, weight: 74.9 },
  { name: 'Fri', calories: 2400, weight: 74.5 },
  { name: 'Sat', calories: 1900, weight: 74.3 },
  { name: 'Sun', calories: 2200, weight: 74.2 },
];

const StatCard = ({ icon: Icon, label, value, color, iconColor, trend }: any) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm group hover:shadow-2xl hover:shadow-slate-200/40 transition-all duration-500 hover:-translate-y-1">
    <div className="flex justify-between items-start mb-8">
      <div className={`p-4 rounded-[1.25rem] ${color} transition-transform group-hover:scale-110 duration-500 shadow-sm`}>
        <Icon className={`w-7 h-7 ${iconColor || 'text-emerald-600'}`} />
      </div>
      {trend && (
        <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full uppercase tracking-widest border border-emerald-100">
          <ArrowUpRight className="w-3.5 h-3.5" /> {trend}
        </span>
      )}
    </div>
    <div>
      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.25em] mb-1.5">{label}</p>
      <p className="text-4xl font-extrabold text-slate-900 tracking-tighter">{value}</p>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-emerald-600 font-black uppercase tracking-[0.4em] text-[10px] mb-2">Protocol Active</p>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Evening, Alex.</h2>
          <p className="text-slate-400 mt-4 font-medium text-lg max-w-lg leading-relaxed">Your recovery cycle is 12% faster today. Heart rate variability is optimal.</p>
        </div>
        <button className="flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-[1.25rem] font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95">
          <Plus className="w-4 h-4" /> Log Vital Data
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard icon={Activity} label="Activity Level" value="42 min" color="bg-blue-50" iconColor="text-blue-600" trend="+15%" />
        <StatCard icon={Flame} label="Metabolic Rate" value="1,840" color="bg-orange-50" iconColor="text-orange-600" trend="Optimal" />
        <StatCard icon={Clock} label="Sleep Efficiency" value="7.2h" color="bg-indigo-50" iconColor="text-indigo-600" />
        <StatCard icon={Heart} label="BPM Peak" value="142" color="bg-rose-50" iconColor="text-rose-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm group overflow-hidden relative">
          <div className="flex justify-between items-center mb-12 relative z-10">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Weight Analysis</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Rolling 7-Day Average</p>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-100">Weekly View</div>
          </div>
          <div className="h-[350px] w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
                <Tooltip 
                  cursor={{ stroke: '#10b981', strokeWidth: 2 }}
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '16px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#10b981" 
                  strokeWidth={4} 
                  dot={{ r: 0 }}
                  activeDot={{ r: 8, fill: '#10b981', strokeWidth: 4, stroke: '#ffffff' }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-50/10 to-transparent pointer-events-none"></div>
        </div>

        <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm group">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">Caloric Distribution</h3>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Daily Macro Summary</p>
            </div>
            <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center border border-orange-100"><Flame className="w-5 h-5 text-orange-500" /></div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }} />
                <Area 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="#f59e0b" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorCal)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-emerald-600 rounded-[4rem] p-16 text-white relative overflow-hidden group hover:shadow-2xl hover:shadow-emerald-200 transition-all duration-700">
        <div className="relative z-10 max-w-xl">
          <h3 className="text-4xl font-black mb-6 tracking-tighter leading-tight">Your physiology is ready for advancement.</h3>
          <p className="text-emerald-50 text-lg mb-10 leading-relaxed font-medium opacity-90">Our AI neural models suggest moving into a 'Cutting' phase to maximize muscle definition based on your 30-day weight trajectory.</p>
          <button className="bg-white text-emerald-700 px-12 py-5 rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-emerald-50 hover:scale-105 transition-all shadow-2xl shadow-emerald-900/10 active:scale-95">
            Optimize Protocol
          </button>
        </div>
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-white/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3 group-hover:scale-110 transition-transform duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-400/10 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4"></div>
      </div>
    </div>
  );
};

export default Dashboard;