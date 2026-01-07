
import React, { useState, useMemo } from 'react';
import { Calculator, Info, TrendingDown, TrendingUp } from 'lucide-react';

const BMICalculator: React.FC = () => {
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);

  const bmi = useMemo(() => {
    const hInMeters = height / 100;
    return parseFloat((weight / (hInMeters * hInMeters)).toFixed(1));
  }, [weight, height]);

  const getBMIStatus = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' };
    if (val < 25) return { label: 'Normal', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' };
    if (val < 30) return { label: 'Overweight', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' };
    return { label: 'Obese', color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' };
  };

  const status = getBMIStatus(bmi);

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in zoom-in duration-500 pb-20">
      <header className="text-center">
        <h2 className="text-4xl font-black text-slate-900 mb-2 tracking-tighter">BMI Intelligence</h2>
        <p className="text-slate-500 font-medium">Structural biological assessment based on anthropometric data.</p>
      </header>

      <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between items-end mb-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Current Weight</label>
                <span className="text-2xl font-black text-emerald-600 tracking-tighter">{weight} kg</span>
              </div>
              <input 
                type="range" min="30" max="200" step="0.5"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500 border border-slate-200"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end mb-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] ml-1">Total Height</label>
                <span className="text-2xl font-black text-emerald-600 tracking-tighter">{height} cm</span>
              </div>
              <input 
                type="range" min="100" max="250"
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500 border border-slate-200"
              />
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl flex gap-4 items-start border border-slate-100">
              <Info className="w-5 h-5 text-slate-400 mt-1 flex-shrink-0" />
              <p className="text-xs text-slate-400 font-medium italic">BMI is a baseline metric and doesn't discriminate between skeletal muscle and visceral adipose tissue.</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
             <div className="relative">
                <div className="w-56 h-56 rounded-full border-[12px] border-slate-50 flex items-center justify-center flex-col shadow-sm bg-white relative z-10">
                  <span className="text-6xl font-black text-slate-900 tracking-tighter leading-none">{bmi}</span>
                  <span className="text-[10px] font-black text-slate-400 mt-4 uppercase tracking-[0.4em]">Index Score</span>
                </div>
                <div className={`absolute -bottom-6 left-1/2 -translate-x-1/2 px-8 py-3 rounded-2xl border-2 shadow-lg z-20 ${status.bg} ${status.color} ${status.border} font-black uppercase tracking-widest text-xs whitespace-nowrap`}>
                  {status.label}
                </div>
                <div className={`absolute inset-0 rounded-full blur-[40px] opacity-30 ${status.bg}`}></div>
             </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,_rgba(16,185,129,0.05)_0%,_transparent_60%)] pointer-events-none"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: TrendingDown, label: 'Health Risk', value: 'Optimized', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { icon: TrendingUp, label: 'Ideal Weight', value: '65-72 kg', color: 'text-blue-600', bg: 'bg-blue-50' },
          { icon: Calculator, label: 'BMR Est.', value: '1,850 kcal', color: 'text-indigo-600', bg: 'bg-indigo-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-200 flex items-center gap-5 shadow-sm">
            <div className={`p-4 rounded-2xl ${stat.bg} border border-slate-50 shadow-sm`}>
               <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{stat.label}</p>
              <p className="text-xl font-black text-slate-900 tracking-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BMICalculator;