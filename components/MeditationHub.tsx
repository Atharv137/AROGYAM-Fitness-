
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, Wind, Moon, Sun, Flower2, Sparkles, ChevronRight, Loader2, Image as ImageIcon, Video, Wand2, Info, Wind as WindIcon, Move, Zap, ArrowRight } from 'lucide-react';
import { getYogaSequence, generateExerciseImage } from '../services/geminiService';
import { YogaSequence, YogaAsana } from '../types';
import { GoogleGenAI } from "@google/genai";

const sessions = [
  { id: 1, title: 'Deep Focus', duration: 300, color: 'from-blue-50 to-indigo-100', icon: Wind, iconColor: 'text-blue-600' },
  { id: 2, title: 'Sleep Well', duration: 600, color: 'from-slate-100 to-slate-200', icon: Moon, iconColor: 'text-indigo-600' },
  { id: 3, title: 'Morning Calm', duration: 180, color: 'from-amber-50 to-orange-100', icon: Sun, iconColor: 'text-amber-600' },
];

const MeditationHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'meditation' | 'yoga' | 'sounds' | 'visuals'>('meditation');
  const [activeSession, setActiveSession] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  // Yoga States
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

  const handleInitiateYogaProtocol = async (goal: string) => {
    setLoadingYoga(true);
    setYogaSequence(null);
    try {
      const sequence = await getYogaSequence(goal);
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

  const yogaGoals = [
    { id: 'Flexibility & Stretching', title: 'Hatha Mobility', desc: 'Unlock deep joint flexibility and connective tissue length.', icon: Move, color: 'blue' },
    { id: 'Stress Relief & Calm', title: 'Restorative Zen', desc: 'Neural down-regulation through slow, grounding asanas.', icon: WindIcon, color: 'teal' },
    { id: 'Morning Energy', title: 'Surya Vinyasa', desc: 'Vibrant sun salutations to initialize your morning prana.', icon: Sun, color: 'amber' },
    { id: 'Core Strength', title: 'Asana Balance', desc: 'Core-centric sequences for total structural stability.', icon: Zap, color: 'emerald' },
  ];

  const generateZenVideo = async () => {
    // @ts-ignore
    const hasKey = await window.aistudio.hasSelectedApiKey();
    if (!hasKey) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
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

  if (loadingYoga) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-in fade-in duration-500">
        <div className="relative">
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shadow-xl shadow-emerald-100/20">
            <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
          </div>
          <div className="absolute inset-0 bg-emerald-400/20 rounded-full blur-2xl animate-pulse"></div>
        </div>
        <div className="text-center">
          <h3 className="text-3xl font-black text-slate-900 tracking-tighter">Channeling Ancient Veda</h3>
          <p className="text-slate-500 font-medium mt-2">Synthesizing a custom Hatha-Vinyasa sequence for your biology...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 animate-in fade-in duration-500 max-w-6xl mx-auto pb-24">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Mindfulness</h2>
          <p className="text-slate-500 font-medium">Holistic neuro-balance and metabolic recovery.</p>
        </div>
        
        <div className="flex bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
          {[
            { id: 'meditation', label: 'Meditation' },
            { id: 'yoga', label: 'Asana Flow' },
            { id: 'sounds', label: 'Audio' },
            { id: 'visuals', label: 'Zen Vision' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${
                activeTab === tab.id 
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-100' 
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-50'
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
            <div className={`relative overflow-hidden rounded-[4rem] bg-gradient-to-br ${activeSession.color} p-20 text-slate-900 shadow-2xl border border-white transition-all duration-700`}>
              <div className="relative z-10 flex flex-col items-center text-center">
                <activeSession.icon className={`w-24 h-24 mb-10 opacity-80 animate-pulse ${activeSession.iconColor}`} />
                <h3 className="text-6xl font-black mb-6 tracking-tighter">{activeSession.title}</h3>
                <p className="text-slate-500 mb-16 uppercase tracking-[0.5em] font-black text-[10px]">Harmonizing Respiration</p>
                <div className="text-[12rem] font-mono font-black mb-16 tracking-tighter leading-none text-slate-900 opacity-90">{formatTime(timeLeft)}</div>
                <div className="w-full max-w-2xl bg-white/50 rounded-full h-4 mb-20 border border-white overflow-hidden shadow-inner">
                  <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000 ease-linear shadow-lg shadow-emerald-200" style={{ width: `${progress}%` }}></div>
                </div>
                <div className="flex gap-10">
                  <button onClick={() => setIsActive(!isActive)} className="w-28 h-28 rounded-full bg-white text-emerald-600 flex items-center justify-center hover:scale-110 transition-transform shadow-2xl active:scale-95 border border-slate-100">
                    {isActive ? <Pause className="fill-current w-10 h-10" /> : <Play className="ml-1 fill-current w-10 h-10" />}
                  </button>
                  <button onClick={() => setActiveSession(null)} className="w-28 h-28 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-white transition-all border border-slate-200 shadow-lg">
                    <RotateCcw className="w-10 h-10" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {sessions.map((s) => (
                <div key={s.id} onClick={() => startSession(s)} className="group cursor-pointer relative overflow-hidden rounded-[3rem] bg-white border border-slate-200 p-12 text-slate-900 hover:border-emerald-300 transition-all shadow-sm hover:shadow-2xl">
                  <div className="relative z-10">
                    <div className="p-5 rounded-2xl bg-slate-50 inline-block mb-16 border border-slate-100 group-hover:bg-emerald-50 group-hover:border-emerald-100 transition-all">
                      <s.icon className={`w-12 h-12 ${s.iconColor}`} />
                    </div>
                    <h4 className="text-4xl font-black mb-2 tracking-tighter"> {s.title}</h4>
                    <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">{Math.floor(s.duration / 60)} Minute Immersion</p>
                    <div className="mt-16 flex items-center gap-3 font-black text-[10px] uppercase tracking-widest text-emerald-600 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">Initiate Protocol <Play className="w-3 h-3 fill-current" /></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === 'yoga' && (
        <div className="space-y-12 animate-in slide-in-from-bottom duration-500">
          {!yogaSequence ? (
            <div className="space-y-12">
              <header className="text-center max-w-3xl mx-auto">
                <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-4">Select Flow Intensity</h2>
                <p className="text-slate-500 text-lg font-medium">Choose a spiritual & physical focus area to initialize your asana practice.</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {yogaGoals.map((goal) => (
                  <button
                    key={goal.id}
                    onClick={() => handleInitiateYogaProtocol(goal.id)}
                    className="group bg-white p-10 rounded-[3rem] border border-slate-200 text-left hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-100/40 transition-all flex flex-col items-start relative overflow-hidden"
                  >
                    <div className={`p-5 rounded-[1.5rem] mb-10 group-hover:scale-110 transition-transform bg-${goal.color}-50 border border-${goal.color}-100 shadow-sm`}>
                      <goal.icon className={`w-8 h-8 text-${goal.color}-600`} />
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{goal.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">{goal.desc}</p>
                    <div className="mt-12 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                      Begin Flow <Flower2 className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-16">
              <div className="flex justify-between items-center bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
                 <div>
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{yogaSequence.title}</h3>
                    <p className="text-slate-500 mt-2 font-medium italic opacity-80">"{yogaSequence.description}"</p>
                 </div>
                 <button onClick={() => setYogaSequence(null)} className="px-8 py-3 bg-slate-50 text-slate-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-slate-200 hover:bg-slate-100 transition-all">
                   Sequence Reset
                 </button>
              </div>

              <div className="grid gap-12">
                {yogaSequence.asanas.map((asana, i) => (
                  <div key={i} className="flex flex-col lg:flex-row bg-white rounded-[3.5rem] overflow-hidden group hover:border-emerald-100 transition-all border border-slate-200 shadow-sm">
                    <div className="lg:w-2/5 aspect-square relative bg-slate-50 flex items-center justify-center border-r border-slate-200 overflow-hidden">
                      {asana.imageUrl ? (
                        <img src={asana.imageUrl} alt={asana.name} className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000 opacity-90 group-hover:opacity-100 transition-opacity" />
                      ) : (
                        <div className="flex flex-col items-center justify-center p-12 text-center">
                          {imgLoading[asana.name] ? <Loader2 className="w-14 h-14 animate-spin text-emerald-500" /> : <ImageIcon className="w-20 h-20 text-slate-200" />}
                        </div>
                      )}
                      <div className="absolute top-10 left-10 w-14 h-14 rounded-3xl bg-white border border-slate-200 text-emerald-600 flex items-center justify-center font-black text-2xl shadow-xl">{i + 1}</div>
                    </div>
                    <div className="flex-1 p-16">
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-12">
                        <div>
                           <h4 className="text-4xl font-black text-slate-900 leading-none tracking-tight">{asana.name}</h4>
                           <p className="text-emerald-600 font-black italic mt-4 tracking-[0.2em] text-sm uppercase">{asana.sanskritName}</p>
                        </div>
                        <div className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100 shadow-sm whitespace-nowrap">Duration: {asana.duration}</div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-16">
                        <div className="space-y-6">
                          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3"><Sparkles className="w-5 h-5 text-emerald-500" /> Physiological Benefits</h5>
                          <p className="text-lg text-slate-600 leading-relaxed font-medium">{asana.benefits}</p>
                        </div>
                        <div className="space-y-6">
                          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] flex items-center gap-3"><ChevronRight className="w-5 h-5 text-emerald-500" /> Procedural Steps</h5>
                          <ul className="space-y-5">
                            {asana.steps.map((step, idx) => (
                              <li key={idx} className="text-sm text-slate-500 flex gap-5 leading-relaxed font-medium"><span className="text-emerald-500 font-black">0{idx + 1}</span>{step}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'sounds' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in slide-in-from-right duration-500">
          <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-sm">
            <h3 className="text-3xl font-black mb-10 flex items-center gap-6 text-slate-900">
              <div className="p-4 bg-emerald-50 rounded-3xl border border-emerald-100 shadow-sm"><Volume2 className="text-emerald-600" /></div>
              Audio Environments
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {['Forest Rain', 'Ocean Waves', 'Campfire', 'City Cafe', 'White Noise', 'Deep Space'].map((sound) => (
                <button key={sound} className="p-6 rounded-[1.5rem] border border-slate-200 text-slate-500 font-black text-[10px] uppercase tracking-widest hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all text-left bg-slate-50/50 shadow-sm">{sound}</button>
              ))}
            </div>
          </div>
          <div className="bg-white p-12 rounded-[3.5rem] border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center relative overflow-hidden">
             <div className="w-24 h-24 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center mb-10 shadow-xl shadow-blue-100 animate-pulse"><WindIcon className="w-12 h-12 text-blue-500" /></div>
             <h3 className="text-3xl font-black mb-3 text-slate-900 tracking-tight">Box Breathing 4-4-4-4</h3>
             <p className="text-slate-500 mb-10 font-medium text-lg">Autonomous nervous system recalibration protocol.</p>
             <button className="px-12 py-5 bg-slate-900 text-white rounded-[1.5rem] font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-all shadow-xl active:scale-95">Engage Sequence</button>
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.03)_0%,_transparent_70%)] pointer-events-none"></div>
          </div>
        </div>
      )}

      {activeTab === 'visuals' && (
        <div className="space-y-10 animate-in slide-in-from-bottom duration-500">
          <div className="bg-white p-12 rounded-[4rem] border border-slate-200 shadow-sm relative overflow-hidden">
             <div className="flex flex-col lg:flex-row gap-16 items-start relative z-10">
               <div className="lg:w-1/3 space-y-8">
                 <div className="p-5 bg-emerald-50 rounded-[1.5rem] border border-emerald-100 inline-block shadow-sm"><Video className="w-10 h-10 text-emerald-600" /></div>
                 <h3 className="text-4xl font-black text-slate-900 tracking-tighter">Zen Vision</h3>
                 <p className="text-slate-500 text-lg leading-relaxed font-medium">Synthesize ultra-high definition cinematic backdrops powered by <b>Veo 3.1</b>. Choose a theme to begin your visual meditation.</p>
                 <div className="space-y-4">
                    {['Nebula Bloom', 'Ocean Abyss', 'Rainforest Mist', 'Solar Flare', 'Cyber Garden'].map(theme => (
                      <button key={theme} onClick={() => setVideoPrompt(`${theme} meditation visual, high definition, peaceful, slow motion, cinematic`)} className={`w-full p-5 rounded-[1.25rem] border text-left transition-all text-[10px] font-black uppercase tracking-widest ${videoPrompt.includes(theme) ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-slate-50 text-slate-400 hover:border-slate-400 shadow-sm'}`}>{theme}</button>
                    ))}
                 </div>
                 <button onClick={generateZenVideo} disabled={videoLoading} className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-6 rounded-[1.5rem] transition-all shadow-2xl shadow-emerald-100 flex items-center justify-center gap-4 disabled:opacity-50 uppercase tracking-[0.2em] text-xs">
                   {videoLoading ? <Loader2 className="animate-spin w-6 h-6" /> : <><Wand2 className="w-6 h-6" /> Generate Vision</>}
                 </button>
               </div>
               <div className="flex-1 w-full aspect-video bg-slate-50 rounded-[3rem] border border-slate-200 overflow-hidden flex items-center justify-center relative shadow-inner">
                 {videoLoading ? (
                   <div className="text-center p-20 animate-in fade-in zoom-in duration-500">
                      <div className="relative mb-12"><div className="w-40 h-40 bg-emerald-50 rounded-full border-2 border-emerald-100 flex items-center justify-center mx-auto shadow-2xl"><Loader2 className="w-16 h-16 animate-spin text-emerald-600" /></div></div>
                      <h4 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Synthesizing Vision</h4>
                      <p className="text-slate-400 text-lg max-w-sm mx-auto italic font-medium">"Patience is the calm in the storm of progression."</p>
                   </div>
                 ) : videoUrl ? (
                   <video src={videoUrl} autoPlay loop className="w-full h-full object-cover animate-in fade-in duration-1000" />
                 ) : (
                   <div className="text-center p-20 opacity-30"><Video className="w-24 h-24 text-slate-300 mx-auto mb-8" /><p className="font-black text-xs uppercase tracking-[0.4em] text-slate-400">Interface Standby</p></div>
                 )}
               </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MeditationHub;
