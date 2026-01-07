
import React, { useState, useRef, useEffect } from 'react';
import { getWellnessAdvice } from '../services/geminiService';
import { Send, User, Bot, Loader2, Sparkles, RefreshCw, Activity } from 'lucide-react';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: "Initialization complete. I am your Arogyam Health Intelligence. My neural models are synchronized with your vital data. How can I optimize your sequence today?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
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
      setMessages(prev => [...prev, { role: 'assistant', content: response || "Neural synthesis failed. Please re-establish query parameters." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Interface sync error. Protocol restart recommended." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-14rem)] flex flex-col bg-white rounded-[4rem] border border-slate-100 shadow-[0_40px_100px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="px-12 py-10 flex items-center justify-between bg-white border-b border-slate-50 relative z-10">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-slate-900 rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-slate-200 group">
            <Bot className="w-9 h-9 text-emerald-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tighter">AI Wellness Hub</h3>
            <div className="flex items-center gap-2 mt-1.5">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
               <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.3em]">Quantum Core Ready</span>
            </div>
          </div>
        </div>
        <button 
          onClick={() => setMessages([messages[0]])}
          className="p-4 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100 active:scale-90"
          title="Clear Buffer"
        >
          <RefreshCw className="w-5 h-5" />
        </button>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-12 space-y-14 scroll-smooth bg-slate-50/20 custom-scrollbar"
      >
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-section`}>
            <div className={`max-w-[80%] flex gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-12 h-12 rounded-[1.25rem] flex items-center justify-center flex-shrink-0 shadow-sm border ${
                msg.role === 'user' ? 'bg-white border-slate-100' : 'bg-slate-900 border-slate-800'
              }`}>
                {msg.role === 'user' ? <User className="w-6 h-6 text-slate-400" /> : <Bot className="w-6 h-6 text-emerald-400" />}
              </div>
              <div className={`p-8 rounded-[3rem] leading-relaxed text-base font-medium shadow-sm transition-all hover:shadow-md ${
                msg.role === 'user' 
                  ? 'bg-white text-slate-700 rounded-tr-none border border-slate-50' 
                  : 'bg-slate-900 text-slate-100 rounded-tl-none border border-slate-800'
              }`}>
                <p className="whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex gap-6 items-center">
              <div className="w-12 h-12 rounded-[1.25rem] bg-slate-900 flex items-center justify-center shadow-sm">
                <Loader2 className="w-6 h-6 text-emerald-400 animate-spin" />
              </div>
              <div className="bg-white p-8 rounded-[3rem] rounded-tl-none border border-slate-50 shadow-sm">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce"></div>
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="px-12 py-12 bg-white border-t border-slate-50 relative">
        <div className="flex gap-4 mb-8 flex-wrap">
          {['Analyze my metabolism', 'New HIIT protocol', 'Cortisol ritual', 'Macro-scaling tips'].map((suggestion, i) => (
            <button 
              key={suggestion}
              onClick={() => setInput(suggestion)}
              className="px-6 py-3 bg-white border border-slate-100 rounded-2xl text-[10px] font-black text-slate-400 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition-all flex items-center gap-3 uppercase tracking-widest shadow-sm active:scale-95"
            >
              <Activity className="w-3.5 h-3.5 text-emerald-500" /> {suggestion}
            </button>
          ))}
        </div>
        <div className="relative group">
          <input 
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Optimize your sequence..."
            className="w-full pl-10 pr-24 py-7 bg-slate-50/50 border border-slate-100 rounded-[2.5rem] text-slate-900 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-lg placeholder:text-slate-300 shadow-inner group-hover:border-slate-200"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-emerald-600 text-white rounded-[1.25rem] flex items-center justify-center hover:bg-emerald-700 hover:scale-105 transition-all shadow-xl shadow-emerald-200/50 disabled:opacity-20 disabled:scale-100 active:scale-95 group"
          >
            <Send className="w-6 h-6 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;