
import React, { useState } from 'react';
import { getDietPlan } from '../services/geminiService';
import { UserProfile, DietPlan, Meal } from '../types';
import { Utensils, Zap, Coffee, Sun, Moon, Loader2, Apple, ChevronRight, Leaf, Flame, Shield, ArrowRight } from 'lucide-react';

const DietPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<DietPlan | null>(null);
  const [profile] = useState<UserProfile>({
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

  const nutritionalProtocols = [
    { id: 'Bulk', title: 'Bulking System', desc: 'Positive caloric surplus engineered for rapid muscle hypertrophy.', icon: Flame, color: 'emerald' },
    { id: 'Cut', title: 'Cutting System', desc: 'Aggressive fat oxidation through precise caloric management.', icon: Zap, color: 'blue' },
    { id: 'Balanced', title: 'Homeostasis', desc: 'Maintenance nutrition based on ayurvedic metabolic rhythms.', icon: Leaf, color: 'teal' },
    { id: 'High Protein', title: 'Protein Shield', desc: 'Maximized nitrogen balance for advanced recovery & lean mass.', icon: Shield, color: 'indigo' },
  ];

  const handleInitiateProtocol = async (goal: string) => {
    setLoading(true);
    setPlan(null);
    try {
      const newPlan = await getDietPlan({ ...profile, goal });
      setPlan(newPlan);
    } catch (error) {
      console.error(error);
      alert("Failed to synthesize nutritional strategy.");
    } finally {
      setLoading(false);
    }
  };

  const MealCard = ({ icon: Icon, time, meal }: { icon: any, time: string, meal: Meal }) => (
    <div className="bg-white p-10 rounded-[3.5rem] border border-slate-200 shadow-sm hover:border-emerald-200 transition-all duration-500 group">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-6">
          <div className="p-5 bg-emerald-50 rounded-3xl group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-sm">
            <Icon className="w-8 h-8 text-emerald-600 group-hover:text-white" />
          </div>
          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-1">{time}</h4>
            <h5 className="text-2xl font-black text-slate-900 tracking-tight">{meal.name}</h5>
          </div>
        </div>
        <div className="text-right">
          <p className="text-3xl font-black text-emerald-600 tracking-tighter">{meal.calories} <span className="text-xs text-slate-400 font-bold uppercase tracking-widest ml-1">kcal</span></p>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">P: {meal.protein}</p>
        </div>
      </div>
      
      <p className="text-slate-500 text-sm mb-10 leading-relaxed font-medium italic border-l-3 border-emerald-100 pl-6">
        "{meal.description}"
      </p>

      <div className="space-y-4">
        <h6 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
          <ChevronRight className="w-4 h-4 text-emerald-500" /> Ingredient Inventory
        </h6>
        {meal.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center p-5 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-emerald-100 transition-colors">
            <span className="text-sm font-bold text-slate-700">{item.name}</span>
            <span className="text-xs font-black text-slate-400 bg-white px-3 py-1 rounded-lg border border-slate-100">{item.calories} cal</span>
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in duration-500">
        <div className="relative">
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shadow-xl shadow-emerald-100/20">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
          </div>
          <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-2xl animate-pulse"></div>
        </div>
        <div className="text-center">
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Synthesizing Nutritional Plan</h3>
          <p className="text-slate-500 font-medium mt-2">Gemini is curating metabolic fuels for your biological requirements...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in slide-in-from-right duration-500 max-w-6xl mx-auto pb-24">
      {!plan ? (
        <div className="space-y-12">
          <header className="text-center max-w-3xl mx-auto">
            <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Nutritional Systems</h2>
            <p className="text-slate-500 text-lg font-medium">Engineer your metabolic environment with AI-calculated nutritional protocols.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {nutritionalProtocols.map((protocol) => (
              <button
                key={protocol.id}
                onClick={() => handleInitiateProtocol(protocol.id)}
                className="group bg-white p-10 rounded-[3rem] border border-slate-200 text-left hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-100/40 transition-all flex flex-col items-start relative overflow-hidden"
              >
                <div className={`p-5 rounded-[1.5rem] mb-10 group-hover:scale-110 transition-transform bg-${protocol.color}-50 border border-${protocol.color}-100 shadow-sm`}>
                  <protocol.icon className={`w-8 h-8 text-${protocol.color}-600`} />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{protocol.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{protocol.desc}</p>
                <div className="mt-12 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  Synthesize Plan <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          <div className="flex justify-between items-center bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-emerald-50 rounded-3xl border border-emerald-100">
                <Leaf className="w-10 h-10 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Dietary Strategy</h3>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-1">Caloric Limit: {plan.dailyCalories} Kcal</p>
              </div>
            </div>
            <button 
              onClick={() => setPlan(null)}
              className="px-8 py-3 bg-slate-50 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 hover:bg-slate-100 transition-all"
            >
              Reset Protocol
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <MealCard icon={Coffee} time="Initialization (Breakfast)" meal={plan.breakfast} />
            <MealCard icon={Sun} time="Mid-Day Metabolic Fuel" meal={plan.lunch} />
            <MealCard icon={Moon} time="Restorative Intake (Dinner)" meal={plan.dinner} />
          </div>

          <div className="bg-white rounded-[3.5rem] border border-slate-200 p-12 shadow-sm">
            <div className="flex items-center gap-5 mb-12">
              <div className="p-5 bg-amber-50 border border-amber-100 rounded-[1.5rem] shadow-sm">
                 <Apple className="w-8 h-8 text-amber-600" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Ancillary Sustenance</h3>
                <p className="text-slate-500 font-medium">Strategic snacks to maintain glycemic stability.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {plan.snacks.map((snack, i) => (
                <div key={i} className="group p-10 rounded-[2.5rem] border border-slate-100 bg-slate-50/50 hover:border-amber-200 transition-all flex justify-between items-start shadow-sm">
                  <div className="space-y-8 flex-1">
                    <div>
                      <h5 className="text-2xl font-black text-slate-700 group-hover:text-amber-600 transition-colors tracking-tight">{snack.name}</h5>
                      <p className="text-slate-400 text-sm mt-3 leading-relaxed italic">"{snack.description}"</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {snack.items.map((it, idx) => (
                        <span key={idx} className="bg-white border border-slate-100 px-5 py-2 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest shadow-sm">
                          {it.name} <span className="text-amber-600 ml-1">({it.calories}c)</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right ml-8">
                    <p className="text-5xl font-black text-amber-500 leading-none tracking-tighter">{snack.calories}</p>
                    <p className="text-[10px] text-slate-400 font-black uppercase mt-3 tracking-[0.2em]">Calories</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DietPlanner;
