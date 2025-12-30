
import React, { useState, useRef, useEffect } from 'react';
import { getWellnessAdvice } from '../services/geminiService';
import { Send, User, Bot, Loader2, Sparkles } from 'lucide-react';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Hello! I'm your Arogyam AI Coach. How can I assist your biological optimization today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));
      const response = await getWellnessAdvice(userMsg, history as any);
      setMessages(prev => [...prev, { role: 'assistant', content: response || "System calibration error. Could not retrieve advice." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Interface error detected. Please restart consultation." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-14rem)] flex flex-col animate-in slide-in-from-bottom duration-500">
      <div className="bg-slate-900 rounded-t-[2.5rem] border border-slate-800 border-b-0 p-8 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-emerald-500/10 rounded-[1.25rem] flex items-center justify-center border border-emerald-500/20 shadow-inner">
            <Bot className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-100 tracking-tight">Arogyam AI Engine</h3>
            <div className="flex items-center gap-2 mt-1">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">Neural Network Online</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="px-5 py-2.5 text-[10px] font-black text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 border border-slate-800 rounded-xl transition-all uppercase tracking-widest"
        >
          Reset Session
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 bg-slate-950 border-x border-slate-800 overflow-y-auto p-10 space-y-8 shadow-inner"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex gap-5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl border ${
                msg.role === 'user' ? 'bg-slate-900 border-slate-700' : 'bg-emerald-600 border-emerald-500 shadow-emerald-900/20'
              }`}>
                {msg.role === 'user' ? <User className="w-6 h-6 text-slate-300" /> : <Bot className="w-6 h-6 text-slate-950" />}
              </div>
              <div className={`p-6 rounded-[2rem] shadow-2xl leading-relaxed text-sm font-medium ${
                msg.role === 'user' 
                  ? 'bg-slate-900 text-slate-200 rounded-tr-none border border-slate-800' 
                  : 'bg-emerald-600 text-slate-950 rounded-tl-none font-bold'
              }`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center shadow-2xl border border-emerald-500">
                <Loader2 className="w-6 h-6 text-slate-950 animate-spin" />
              </div>
              <div className="bg-slate-900 p-6 rounded-[2rem] rounded-tl-none border border-slate-800 shadow-xl">
                <div className="flex gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-900 rounded-b-[2.5rem] border border-slate-800 border-t-0 p-8 shadow-2xl">
        <div className="relative group">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Query biological metrics or nutritional protocols..."
            className="w-full pl-8 pr-16 py-5 bg-slate-950 border border-slate-800 rounded-2xl text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all shadow-inner group-hover:border-slate-700"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-emerald-600 text-slate-950 rounded-xl flex items-center justify-center hover:bg-emerald-500 transition-all shadow-xl disabled:opacity-30 disabled:grayscale active:scale-90"
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
        <div className="mt-6 flex gap-3 flex-wrap">
          {['4-week bulk macro plan', 'Cortisol regulation tips', 'HIIT for fat oxidation', 'Ayurvedic sleep ritual'].map(suggestion => (
            <button 
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="px-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-[10px] font-black text-slate-500 hover:bg-emerald-500/10 hover:text-emerald-400 hover:border-emerald-500/30 transition-all flex items-center gap-2 uppercase tracking-widest"
            >
              <Sparkles className="w-3 h-3 text-emerald-500" /> {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;