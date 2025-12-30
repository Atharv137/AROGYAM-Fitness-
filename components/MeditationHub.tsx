
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Wind, Moon, Sun, Flower2, Sparkles, ChevronRight, Loader2, Image as ImageIcon, Video, Wand2, Info } from 'lucide-react';
import { getYogaSequence, generateExerciseImage } from '../services/geminiService';
import { YogaSequence, YogaAsana } from '../types';
import { GoogleGenAI } from "@google/genai";

const sessions = [
  { id: 1, title: 'Deep Focus', duration: 300, color: 'from-blue-600/20 to-indigo-900/40', icon: Wind, iconColor: 'text-blue-400' },
  { id: 2, title: 'Sleep Well', duration: 600, color: 'from-slate-800 to-slate-950', icon: Moon, iconColor: 'text-indigo-400' },
  { id: 3, title: 'Morning Calm', duration: 180, color: 'from-amber-600/20 to-orange-900/40', icon: Sun, iconColor: 'text-amber-400' },
];

const MeditationHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'meditation' | 'yoga' | 'sounds' | 'visuals'>('meditation');
  const [activeSession, setActiveSession] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  // Yoga States
  const [yogaGoal, setYogaGoal] = useState('Flexibility');
  const [yogaSequence, setYogaSequence] = useState<YogaSequence | null>(null);
  const [loadingYoga, setLoadingYoga] = useState(false);
  const [imgLoading, setImgLoading] = useState<Record<string, boolean>>({});

  // Veo Video States
  const [videoLoading, setVideoLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoPrompt, setVideoPrompt] = useState('Ethereal mountain stream with glowing lotus flowers, cinematic lighting, 4k, peaceful');

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startSession = (session: any) => {
    setActiveSession(session);
    setTimeLeft(session.duration);
    setIsActive(true);
  };

  const handleGenerateYoga = async () => {
    setLoadingYoga(true);
    setYogaSequence(null);
    try {
      const sequence = await getYogaSequence(yogaGoal);
      setYogaSequence(sequence);
      
      sequence.asanas.forEach(async (asana: YogaAsana, index: number) => {
        setImgLoading(prev => ({ ...prev, [asana.name]: true }));
        const imageUrl = await generateExerciseImage(asana.name, asana.steps.join('. '));
        setYogaSequence(current => {
          if (!current) return null;
          const updatedAsanas = [...current.asanas];
          updatedAsanas[index] = { ...updatedAsanas[index], imageUrl };
          return { ...current, asanas: updatedAsanas };
        });
        setImgLoading(prev => ({ ...prev, [asana.name]: false }));
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingYoga(false);
    }
  };

  const generateZenVideo = async () => {
    // 1. Check API Key for Veo
    // @ts-ignore
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      // Proceed after triggering dialog
    }

    setVideoLoading(true);
    setVideoUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: videoPrompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({operation: operation});
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await response.blob();
        const localUrl = URL.createObjectURL(blob);
        setVideoUrl(localUrl);
      }
    } catch (error) {
      console.error("Video generation failed:", error);
      alert("Video generation encountered an error. Please ensure you have selected a valid paid project API key.");
    } finally {
      setVideoLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const progress = activeSession ? (1 - timeLeft / activeSession.duration) * 100 : 0;

  return (
    <div className="space-y-10 animate-in fade-in duration-500 max-w-6xl mx-auto pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-100 tracking-tighter">Mindfulness & Yoga</h2>
          <p className="text-slate-500 font-medium">Holistic neuro-balance and physical recovery.</p>
        </div>
        
        <div className="flex bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-xl shadow-black/40">
          {[
            { id: 'meditation', label: 'Meditation' },
            { id: 'yoga', label: 'Yoga' },
            { id: 'sounds', label: 'Sounds' },
            { id: 'visuals', label: 'Zen Vision' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                activeTab === tab.id 
                  ? 'bg-emerald-600 text-slate-950 shadow-lg shadow-emerald-500/20' 
                  : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {activeTab === 'meditation' && (
        <>
          {activeSession ? (
            <div className={`relative overflow-hidden rounded-[3rem] bg-gradient-to-br ${activeSession.color} p-16 text-white shadow-3xl border border-white/5 transition-all duration-700`}>
              <div className="relative z-10 flex flex-col items-center text-center">
                <activeSession.icon className={`w-20 h-20 mb-8 opacity-80 animate-pulse ${activeSession.iconColor}`} />
                <h3 className="text-5xl font-black mb-4 tracking-tighter">{activeSession.title}</h3>
                <p className="text-white/40 mb-16 uppercase tracking-[0.4em] font-black text-[10px]">Sync with your heart rate</p>
                
                <div className="text-[10rem] font-mono font-black mb-16 tracking-tighter leading-none opacity-90">
                  {formatTime(timeLeft)}
                </div>

                <div className="w-full max-w-xl bg-white/5 rounded-full h-3 mb-16 border border-white/5 overflow-hidden">
                  <div 
                    className="bg-emerald-400 h-full rounded-full transition-all duration-1000 ease-linear shadow-[0_0_20px_rgba(52,211,153,0.5)]"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <div className="flex gap-8">
                  <button 
                    onClick={() => setIsActive(!isActive)}
                    className="w-24 h-24 rounded-full bg-white text-slate-950 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl shadow-white/10 active:scale-95"
                  >
                    {isActive ? <Pause className="fill-current w-8 h-8" /> : <Play className="ml-1 fill-current w-8 h-8" />}
                  </button>
                  <button 
                    onClick={() => setActiveSession(null)}
                    className="w-24 h-24 rounded-full bg-slate-900/50 text-white flex items-center justify-center hover:bg-slate-900 transition-all border border-white/10"
                  >
                    <RotateCcw className="w-8 h-8" />
                  </button>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-full">
                 <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
                 <div className="absolute bottom-1/4 right-1/4 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[120px] animate-pulse delay-700"></div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {sessions.map((s) => (
                <div 
                  key={s.id}
                  onClick={() => startSession(s)}
                  className="group cursor-pointer relative overflow-hidden rounded-[2.5rem] bg-slate-900 border border-slate-800 p-10 text-white hover:border-emerald-500/30 transition-all shadow-2xl hover:shadow-emerald-500/5"
                >
                  <div className="relative z-10">
                    <div className="p-4 rounded-2xl bg-slate-950 inline-block mb-12 border border-slate-800 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/20 transition-all">
                      <s.icon className={`w-10 h-10 ${s.iconColor}`} />
                    </div>
                    <h4 className="text-3xl font-black mb-1 tracking-tight">{s.title}</h4>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{Math.floor(s.duration / 60)} Minutes Session</p>
                    <div className="mt-12 flex items-center gap-2 font-black text-[10px] uppercase tracking-widest text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity">
                      Initiate Flow <Play className="w-3 h-3 fill-current" />
                    </div>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl group-hover:bg-emerald-500/10 transition-all"></div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'yoga' && (
        <div className="space-y-10 animate-in slide-in-from-bottom duration-500">
          <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl">
             <div className="flex flex-col md:flex-row gap-8 items-end mb-12">
               <div className="flex-1 space-y-3">
                 <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] ml-2">Metabolic Focus</label>
                 <select 
                   value={yogaGoal}
                   onChange={(e) => setYogaGoal(e.target.value)}
                   className="w-full p-4 rounded-2xl bg-slate-950 border border-slate-800 text-slate-200 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-bold text-lg"
                 >
                   <option>Flexibility & Stretching</option>
                   <option>Stress Relief & Calm</option>
                   <option>Morning Energy</option>
                   <option>Posture Correction</option>
                   <option>Core Strength</option>
                 </select>
               </div>
               <button 
                 onClick={handleGenerateYoga}
                 disabled={loadingYoga}
                 className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-4.5 px-10 rounded-2xl transition-all shadow-xl shadow-emerald-950/20 flex items-center gap-3 disabled:opacity-50 uppercase tracking-widest text-xs"
               >
                 {loadingYoga ? <Loader2 className="animate-spin w-5 h-5" /> : <><Flower2 className="w-5 h-5" /> Curate Sequence</>}
               </button>
             </div>

             {yogaSequence ? (
               <div className="space-y-16">
                 <div className="border-b border-slate-800 pb-10">
                    <h3 className="text-4xl font-black text-slate-100 tracking-tighter">{yogaSequence.title}</h3>
                    <p className="text-slate-400 mt-4 leading-relaxed max-w-2xl text-lg font-medium italic opacity-80">"{yogaSequence.description}"</p>
                 </div>
                 <div className="grid gap-12">
                   {yogaSequence.asanas.map((asana, i) => (
                     <div key={i} className="flex flex-col lg:flex-row bg-slate-950 rounded-[3rem] overflow-hidden group hover:border-emerald-500/20 transition-all border border-slate-900 shadow-3xl">
                       <div className="lg:w-1/3 aspect-square relative bg-slate-900 flex items-center justify-center border-r border-slate-800">
                         {asana.imageUrl ? (
                           <img src={asana.imageUrl} alt={asana.name} className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000 opacity-60 group-hover:opacity-100 transition-opacity" />
                         ) : (
                           <div className="flex flex-col items-center justify-center text-slate-800">
                             {imgLoading[asana.name] ? <Loader2 className="w-12 h-12 animate-spin text-emerald-500" /> : <ImageIcon className="w-16 h-16 opacity-10" />}
                           </div>
                         )}
                         <div className="absolute top-8 left-8 w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 text-emerald-400 flex items-center justify-center font-black text-xl shadow-2xl">
                           {i + 1}
                         </div>
                       </div>
                       <div className="flex-1 p-12">
                         <div className="flex flex-col sm:flex-row justify-between items-start gap-6 mb-10">
                            <div>
                               <h4 className="text-3xl font-black text-slate-100 leading-none">{asana.name}</h4>
                               <p className="text-emerald-500 font-black italic mt-3 tracking-widest text-sm">{asana.sanskritName}</p>
                            </div>
                            <div className="bg-emerald-500/10 text-emerald-400 px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-500/20 whitespace-nowrap">⏱️ {asana.duration}</div>
                         </div>
                         <div className="grid md:grid-cols-2 gap-12">
                           <div className="space-y-4">
                             <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3"><Sparkles className="w-4 h-4 text-emerald-400" /> Physiological Benefits</h5>
                             <p className="text-sm text-slate-400 leading-relaxed font-medium">{asana.benefits}</p>
                           </div>
                           <div className="space-y-4">
                             <h5 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-3"><ChevronRight className="w-4 h-4 text-emerald-400" /> Procedural Steps</h5>
                             <ul className="space-y-3">
                               {asana.steps.map((step, idx) => (
                                 <li key={idx} className="text-xs text-slate-400 flex gap-4 leading-relaxed font-medium"><span className="text-emerald-500 font-black">0{idx + 1}</span>{step}</li>
                               ))}
                             </ul>
                           </div>
                         </div>
                       </div>
                     </div>
                   ))}
                 </div>
               </div>
             ) : (
               <div className="py-24 flex flex-col items-center text-center">
                 <div className="w-24 h-24 bg-emerald-500/5 border border-emerald-500/10 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl"><Flower2 className="w-12 h-12 text-emerald-400" /></div>
                 <h3 className="text-3xl font-black text-slate-100 mb-4 tracking-tight">Ancient Yogic Synthesis</h3>
                 <p className="text-slate-500 max-w-sm text-lg font-medium">Engineer a personalized asana protocol based on traditional Hatha wisdom and modern biomechanics.</p>
               </div>
             )}
          </div>
        </div>
      )}

      {activeTab === 'visuals' && (
        <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
          <div className="bg-slate-900 p-10 rounded-[3rem] border border-slate-800 shadow-2xl relative overflow-hidden">
             <div className="flex flex-col lg:flex-row gap-10 items-start relative z-10">
               <div className="lg:w-1/3 space-y-6">
                 <div className="p-4 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 inline-block">
                    <Video className="w-8 h-8 text-emerald-400" />
                 </div>
                 <h3 className="text-3xl font-black text-slate-100 tracking-tight">Zen Vision Generator</h3>
                 <p className="text-slate-500 text-sm leading-relaxed">Synthesize ultra-high definition relaxing backdrops powered by <b>Veo 3.1</b>. Choose a theme to begin your visual meditation.</p>
                 
                 <div className="space-y-4 pt-4">
                    {['Nebula Bloom', 'Ocean Abyss', 'Rainforest Mist', 'Solar Flare', 'Cyber Garden'].map(theme => (
                      <button 
                        key={theme}
                        onClick={() => setVideoPrompt(`${theme} meditation visual, high definition, peaceful, slow motion, cinematic`)}
                        className={`w-full p-4 rounded-2xl border text-left transition-all text-xs font-black uppercase tracking-widest ${
                          videoPrompt.includes(theme) ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-slate-800 bg-slate-950 text-slate-500 hover:border-slate-600'
                        }`}
                      >
                        {theme}
                      </button>
                    ))}
                 </div>

                 <button 
                   onClick={generateZenVideo}
                   disabled={videoLoading}
                   className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-5 rounded-2xl transition-all shadow-2xl shadow-emerald-900/40 flex items-center justify-center gap-3 disabled:opacity-50 uppercase tracking-widest text-xs"
                 >
                   {videoLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <><Wand2 className="w-5 h-5" /> Generate Visuals</>}
                 </button>

                 <div className="flex items-center gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 mt-4">
                    <Info className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <p className="text-[10px] text-slate-500 font-medium italic">Veo requires a paid API key. Visit <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-emerald-500 underline">Billing Docs</a> for info.</p>
                 </div>
               </div>

               <div className="flex-1 w-full aspect-video bg-slate-950 rounded-[2.5rem] border border-slate-800 overflow-hidden flex items-center justify-center relative shadow-3xl">
                 {videoLoading ? (
                   <div className="text-center p-12 animate-in fade-in zoom-in duration-500">
                      <div className="relative mb-8">
                         <div className="w-32 h-32 bg-emerald-500/10 rounded-full border-2 border-emerald-500/20 flex items-center justify-center mx-auto">
                            <Loader2 className="w-12 h-12 animate-spin text-emerald-400" />
                         </div>
                         <div className="absolute inset-0 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
                      </div>
                      <h4 className="text-2xl font-black text-slate-100 mb-2 tracking-tight">Synthesizing Vision...</h4>
                      <p className="text-slate-500 text-sm max-w-xs mx-auto italic">"Patience is the calm in the storm of progression."</p>
                      <div className="mt-12 flex gap-1 justify-center">
                        {[1,2,3,4].map(i => <div key={i} className={`w-2 h-2 rounded-full bg-emerald-500/40 animate-bounce [animation-delay:${i*0.2}s]`}></div>)}
                      </div>
                   </div>
                 ) : videoUrl ? (
                   <video 
                     src={videoUrl} 
                     autoPlay 
                     loop 
                     className="w-full h-full object-cover animate-in fade-in duration-1000"
                   />
                 ) : (
                   <div className="text-center p-12 opacity-30">
                     <Video className="w-20 h-20 text-slate-700 mx-auto mb-6" />
                     <p className="font-black text-xs uppercase tracking-widest text-slate-500">Interface Standby</p>
                   </div>
                 )}
                 {videoUrl && (
                   <div className="absolute bottom-8 right-8 p-4 bg-slate-900/80 backdrop-blur-md rounded-2xl border border-white/10 text-emerald-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                      <Sparkles className="w-3 h-3" /> Veo 3.1 Engine Active
                   </div>
                 )}
               </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'sounds' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-right duration-500">
          <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-slate-100">
              <div className="p-3 bg-emerald-500/10 rounded-2xl"><Volume2 className="text-emerald-400" /></div>
              Binaural Soundscapes
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {['Forest Rain', 'Ocean Waves', 'Campfire', 'City Cafe', 'White Noise', 'Deep Space'].map((sound) => (
                <button key={sound} className="p-5 rounded-2xl border border-slate-800 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/30 transition-all text-left bg-slate-950/50">{sound}</button>
              ))}
            </div>
          </div>
          <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-slate-800 shadow-2xl flex flex-col justify-center items-center text-center relative overflow-hidden">
             <div className="w-20 h-20 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mb-6 shadow-2xl animate-pulse"><Wind className="w-10 h-10 text-blue-400" /></div>
             <h3 className="text-2xl font-black mb-2 text-slate-100">Box Breathing 4-4-4-4</h3>
             <p className="text-slate-500 mb-8 font-medium">Autonomous nervous system recalibration protocol.</p>
             <button className="px-10 py-4 bg-slate-100 text-slate-950 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-2xl active:scale-95">Engage Exercise</button>
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.03)_0%,_transparent_70%)] pointer-events-none"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MeditationHub;
