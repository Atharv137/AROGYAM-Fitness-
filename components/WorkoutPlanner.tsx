
import React, { useState } from 'react';
import { getWorkoutPlan, generateExerciseImage } from '../services/geminiService';
import { UserProfile, WorkoutPlan, WorkoutExercise } from '../types';
import { Dumbbell, Loader2, Eye, ShieldCheck, Info, Zap, Target, Activity, Heart, ArrowRight, ChevronLeft, Sparkles } from 'lucide-react';

const WorkoutPlanner: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<WorkoutPlan | null>(null);
  const [imgLoading, setImgLoading] = useState<Record<string, boolean>>({});
  const [profile] = useState<UserProfile>({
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

  const workoutProtocols = [
    { id: 'Muscle Gain', title: 'Hypertrophy', desc: 'Engineered for muscle fiber recruitment and progressive mass gain.', icon: Dumbbell, color: 'bg-emerald-50', iconColor: 'text-emerald-600', ring: 'ring-emerald-100' },
    { id: 'Weight Loss', title: 'Metabolic Cut', desc: 'Aggressive fat oxidation through high-intensity caloric management.', icon: Zap, color: 'bg-orange-50', iconColor: 'text-orange-600', ring: 'ring-orange-100' },
    { id: 'Endurance', title: 'Stamina Drive', desc: 'Long-form cardiovascular efficiency and muscular resilience.', icon: Heart, color: 'bg-rose-50', iconColor: 'text-rose-600', ring: 'ring-rose-100' },
    { id: 'Flexibility', title: 'Mobility Flow', desc: 'Joint health optimization and functional range of motion.', icon: Activity, color: 'bg-blue-50', iconColor: 'text-blue-600', ring: 'ring-blue-100' },
  ];

  const handleInitiateProtocol = async (goal: string) => {
    setLoading(true);
    setPlan(null);
    try {
      const newPlan = await getWorkoutPlan({ ...profile, goal });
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
      alert("Neural synthesis interrupted. Check your project's Gemini configuration.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-12 text-center">
        <div className="relative">
          <div className="w-32 h-32 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shadow-[0_0_80px_rgba(16,185,129,0.15)]">
            <Loader2 className="w-14 h-14 text-emerald-600 animate-spin" />
          </div>
          <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-[100px] animate-pulse"></div>
        </div>
        <div className="max-w-md">
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Synthesizing Protocol</h3>
          <p className="text-slate-500 font-medium leading-relaxed">Gemini Vision is generating biomechanically precise action models based on your biological stature...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-6xl mx-auto pb-24">
      {!plan ? (
        <div className="space-y-16">
          <header className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Advanced Bio-Logic</span>
            </div>
            <h2 className="text-6xl font-black text-slate-900 tracking-tighter mb-6 leading-[0.95]">Select Strategy</h2>
            <p className="text-slate-500 text-xl font-medium leading-relaxed">Choose a core metabolic focus to initialize your AI-curated training sequence.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {workoutProtocols.map((type) => (
              <button
                key={type.id}
                onClick={() => handleInitiateProtocol(type.id)}
                className={`group bg-white p-10 rounded-[4rem] border border-slate-100 text-left hover:border-emerald-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-all duration-700 flex flex-col items-start relative overflow-hidden active:scale-95`}
              >
                <div className={`p-6 rounded-[1.75rem] mb-12 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 ${type.color} ring-4 ${type.ring} ring-opacity-50`}>
                  <type.icon className={`w-10 h-10 ${type.iconColor}`} />
                </div>
                <h4 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">{type.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium mb-12">{type.desc}</p>
                <div className="mt-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 transition-all opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0">
                  Begin Protocol <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-12 animate-in fade-in duration-700">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="flex items-center gap-8">
               <button 
                  onClick={() => setPlan(null)}
                  className="p-5 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-emerald-50 hover:border-emerald-200 transition-all group active:scale-90 shadow-sm"
               >
                  <ChevronLeft className="w-7 h-7 text-slate-400 group-hover:text-emerald-600" />
               </button>
               <div>
                  <h3 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">{plan.title}</h3>
                  <div className="flex items-center gap-5 mt-4">
                    <span className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div> Live Session
                    </span>
                    <span className="text-slate-400 font-bold text-[10px] uppercase tracking-widest border-l border-slate-200 pl-5"> {plan.duration} Intensity</span>
                  </div>
               </div>
            </div>
          </div>

          <div className="grid gap-16">
            {plan.exercises.map((ex, i) => (
              <div key={i} className="group overflow-hidden rounded-[4.5rem] bg-white border border-slate-100 hover:border-emerald-100 transition-all duration-1000 shadow-sm hover:shadow-[0_60px_100px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row">
                <div className="lg:w-[45%] aspect-square bg-slate-50 relative flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100 overflow-hidden">
                  {ex.imageUrl ? (
                    <img src={ex.imageUrl} alt={ex.name} className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000" />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-16 text-center">
                      {imgLoading[ex.name] ? (
                        <div className="space-y-8">
                          <Loader2 className="w-20 h-20 animate-spin mx-auto text-emerald-500/30" />
                          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500">Processing Anatomy...</p>
                        </div>
                      ) : (
                        <>
                          <Dumbbell className="w-24 h-24 mb-6 text-slate-100" />
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-200">Awaiting Image Render</p>
                        </>
                      )}
                    </div>
                  )}
                  <div className="absolute top-12 left-12 w-16 h-16 rounded-3xl bg-white/95 backdrop-blur-md text-slate-900 border border-slate-100 flex items-center justify-center font-black text-2xl shadow-2xl">
                    0{i + 1}
                  </div>
                </div>

                <div className="flex-1 p-16 lg:p-24 flex flex-col justify-center">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-14 gap-8">
                    <h4 className="text-5xl font-black text-slate-900 leading-[1.05] tracking-tighter">{ex.name}</h4>
                    <div className="flex gap-4">
                       <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-6 py-3.5 rounded-2xl border border-emerald-100 uppercase tracking-widest shadow-sm">
                        {ex.sets} Sets
                      </div>
                      <div className="text-[10px] font-black text-blue-600 bg-blue-50 px-6 py-3.5 rounded-2xl border border-blue-100 uppercase tracking-widest shadow-sm">
                        {ex.reps} Reps
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-14">
                    <div>
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.5em] mb-6 flex items-center gap-4">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_12px_rgba(16,185,129,0.5)]"></div> Execution Protocol
                      </h5>
                      <p className="text-slate-600 text-xl leading-relaxed font-medium">{ex.instructions}</p>
                    </div>
                    
                    <div className="flex items-start gap-8 p-10 bg-slate-50/50 rounded-[3rem] border border-slate-100 relative overflow-hidden group/tip">
                      <div className="p-4 bg-white rounded-2xl shadow-sm border border-slate-50"><Info className="w-6 h-6 text-emerald-500" /></div>
                      <div className="relative z-10">
                        <p className="text-sm text-slate-500 font-semibold italic leading-relaxed">Engage core before each rep. Control the eccentric phase for 3 seconds to maximize time under tension.</p>
                      </div>
                      <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-100/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover/tip:scale-150 transition-transform"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-[5rem] p-24 text-white relative overflow-hidden shadow-2xl shadow-slate-300">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-20">
              <div className="max-w-2xl">
                <h4 className="text-4xl font-black mb-8 tracking-tighter">Biological Recovery Protocol</h4>
                <p className="text-slate-400 text-xl leading-relaxed font-medium opacity-90">{plan.recoveryTips}</p>
              </div>
              <button className="whitespace-nowrap bg-emerald-500 text-slate-950 px-16 py-7 rounded-3xl font-black uppercase tracking-[0.25em] text-xs hover:bg-emerald-400 hover:scale-105 transition-all shadow-2xl shadow-emerald-500/30 active:scale-95">
                Protocol Success
              </button>
            </div>
            <div className="absolute top-0 right-0 w-[60rem] h-[60rem] bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[180px]"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkoutPlanner;