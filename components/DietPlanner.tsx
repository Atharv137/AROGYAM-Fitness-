
import React, { useState } from 'react';
import { getDietPlan } from '../services/geminiService';
import { UserProfile, DietPlan, Meal } from '../types';
import { Utensils, Zap, Coffee, Sun, Moon, Loader2, Apple, ChevronRight } from 'lucide-react';

const DietPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<DietPlan | null>(null);
  const [profile, setProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    email: 'alex@arogyam.io',
    weight: 75,
    height: 180,
    age: 30,
    gender: 'Male',
    activityLevel: 'Moderate',
    goal: 'Balanced',
    subscription: 'Premium'
  });

  const generateDiet = async () => {
    setLoading(true);
    try {
      const newPlan = await getDietPlan(profile);
      setPlan(newPlan);
    } catch (error) {
      console.error(error);
      alert("Failed to generate diet plan.");
    } finally {
      setLoading(false);
    }
  };

  const MealCard = ({ icon: Icon, time, meal }: { icon: any, time: string, meal: Meal }) => (
    <div className="bg-slate-900 p-8 rounded-[2.5rem] border border-slate-800 shadow-xl shadow-black/40 hover:border-emerald-500/30 transition-all duration-500 group">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500 group-hover:text-slate-950 transition-all duration-300">
            <Icon className="w-6 h-6 text-emerald-400 group-hover:text-slate-950" />
          </div>
          <div>
            <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">{time}</h4>
            <h5 className="text-xl font-black text-slate-100">{meal.name}</h5>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-black text-emerald-400">{meal.calories} kcal</p>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{meal.protein}</p>
        </div>
      </div>
      
      <p className="text-slate-400 text-sm mb-8 leading-relaxed font-medium italic border-l-2 border-emerald-500/30 pl-4">
        "{meal.description}"
      </p>

      <div className="space-y-3">
        <h6 className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-4 flex items-center gap-2">
          <ChevronRight className="w-3 h-3 text-emerald-500" /> Nutritional Breakdown
        </h6>
        {meal.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center p-4 rounded-2xl bg-slate-950 border border-slate-800/50 hover:border-emerald-500/20 transition-colors">
            <span className="text-sm font-bold text-slate-300">{item.name}</span>
            <span className="text-sm font-black text-slate-500">{item.calories} cal</span>
          </div>
        ))}
      </div>
    </div>
  );

  const goalOptions = [
    { id: 'Bulk', label: 'Bulking', desc: 'Surplus for muscle hypertrophy.' },
    { id: 'Cut', label: 'Cutting', desc: 'Deficit for aesthetic definition.' },
    { id: 'Balanced', label: 'Balanced', desc: 'Ayurvedic metabolic maintenance.' }
  ];

  return (
    <div className="space-y-10 animate-in slide-in-from-right duration-500 max-w-6xl mx-auto pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-100 tracking-tighter">Nutritional Architect</h2>
          <p className="text-slate-500 mt-2 font-medium">Precision AI engineering for your biological requirements.</p>
        </div>
        <button 
          onClick={generateDiet}
          disabled={loading}
          className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 px-10 py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-2xl shadow-emerald-950/20 flex items-center gap-3 disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Zap className="w-5 h-5 fill-current" />}
          Generate {profile.goal} Plan
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {goalOptions.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setProfile({ ...profile, goal: opt.id })}
            className={`p-8 rounded-[2rem] text-left border transition-all relative overflow-hidden group ${
              profile.goal === opt.id 
              ? 'border-emerald-500 bg-emerald-500/5 ring-1 ring-emerald-500/20 shadow-2xl shadow-emerald-950/10' 
              : 'border-slate-800 bg-slate-900 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className={`text-xl font-black ${profile.goal === opt.id ? 'text-emerald-400' : 'text-slate-300'}`}>{opt.label}</h4>
              {profile.goal === opt.id && <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>}
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed group-hover:text-slate-400 transition-colors">{opt.desc}</p>
            {profile.goal === opt.id && <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"></div>}
          </button>
        ))}
      </div>

      {plan ? (
        <div className="space-y-12">
          <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-3xl">
            <div className="relative z-10 space-y-4 text-center lg:text-left">
              <div className="inline-block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl mb-4">
                 <p className="text-[10px] text-emerald-500 font-black uppercase tracking-[0.3em]">Caloric Ceiling</p>
              </div>
              <h3 className="text-7xl font-black text-slate-50 tracking-tighter leading-none">
                {plan.dailyCalories} <span className="text-2xl text-slate-500 font-bold uppercase tracking-widest">Kcal</span>
              </h3>
              <div className="flex gap-4 mt-8 justify-center lg:justify-start">
                <span className="bg-slate-950 border border-slate-800 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400">🎯 {profile.goal} Strategy</span>
                <span className="bg-slate-950 border border-slate-800 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400">⚖️ Target Weight: {profile.weight}kg</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 relative z-10 w-full lg:w-auto">
               {[
                 { label: 'Protein', value: '140g', color: 'text-blue-400', bg: 'bg-blue-500/5' },
                 { label: 'Carbs', value: '210g', color: 'text-amber-400', bg: 'bg-amber-500/5' },
                 { label: 'Fats', value: '65g', color: 'text-rose-400', bg: 'bg-rose-500/5' }
               ].map(m => (
                 <div key={m.label} className={`p-6 rounded-[2rem] text-center border border-white/5 backdrop-blur-xl ${m.bg}`}>
                   <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">{m.label}</p>
                   <p className={`text-2xl font-black ${m.color}`}>{m.value}</p>
                 </div>
               ))}
            </div>
            <div className="absolute -right-40 -top-40 w-[30rem] h-[30rem] bg-emerald-500/5 rounded-full blur-[150px]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <MealCard icon={Coffee} time="Morning Ritual" meal={plan.breakfast} />
            <MealCard icon={Sun} time="Mid-Day Sustenance" meal={plan.lunch} />
            <MealCard icon={Moon} time="Evening Restorative" meal={plan.dinner} />
          </div>

          <div className="bg-slate-900 rounded-[3rem] border border-slate-800 p-12 shadow-2xl">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                 <Apple className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-100 tracking-tight">Metabolic Snacks</h3>
                <p className="text-slate-500 font-medium">Strategic fueling to prevent cortisol spikes.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {plan.snacks.map((snack, i) => (
                <div key={i} className="group p-8 rounded-[2.5rem] border border-slate-950 bg-slate-950/50 hover:border-amber-500/30 transition-all flex justify-between items-start shadow-xl">
                  <div className="space-y-6 flex-1">
                    <div>
                      <h5 className="text-2xl font-black text-slate-200 group-hover:text-amber-400 transition-colors">{snack.name}</h5>
                      <p className="text-slate-500 text-sm mt-2 leading-relaxed italic">"{snack.description}"</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {snack.items.map((it, idx) => (
                        <span key={idx} className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest">
                          {it.name} <span className="text-amber-500 ml-1">({it.calories}c)</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right ml-6">
                    <p className="text-4xl font-black text-amber-500 leading-none tracking-tighter">{snack.calories}</p>
                    <p className="text-[10px] text-slate-600 font-black uppercase mt-2 tracking-widest">Calories</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 rounded-[3rem] p-32 border border-slate-800 text-center shadow-inner relative overflow-hidden">
          <div className="relative z-10">
            <div className="w-28 h-28 bg-emerald-500/10 border border-emerald-500/20 rounded-[2rem] flex items-center justify-center mx-auto mb-8 animate-pulse">
              <Utensils className="w-12 h-12 text-emerald-400" />
            </div>
            <h3 className="text-4xl font-black text-slate-100 mb-4 tracking-tight">Biological Fueling Strategy</h3>
            <p className="text-slate-500 max-w-md mx-auto leading-relaxed font-medium text-lg">Select your goal and let our AI curate a macro-perfect meal system for your unique physiology.</p>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,185,129,0.03)_0%,_transparent_70%)]"></div>
        </div>
      )}
    </div>
  );
};

export default DietPlanner;