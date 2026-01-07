import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Leaf, ShieldCheck, Sparkles, Loader2 } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-8 relative overflow-hidden text-slate-900">
      {/* Background Ambience */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-emerald-200/20 rounded-full blur-[180px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-200/20 rounded-full blur-[180px] animate-pulse delay-1000"></div>

      <div className="w-full max-w-lg bg-white rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.08)] border border-slate-100 p-16 lg:p-20 relative z-10 animate-in zoom-in fade-in duration-1000">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-28 h-28 bg-emerald-50 rounded-[2.5rem] border border-emerald-100 shadow-sm mb-10 group transition-all hover:rotate-6 hover:scale-110">
            <Leaf className="w-14 h-14 text-emerald-600" />
          </div>
          <div className="inline-flex items-center gap-2 mb-4 bg-emerald-50/50 px-4 py-1 rounded-full border border-emerald-50">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Protocol Hub v2.5</span>
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-4">Arogyam</h1>
          <p className="text-slate-400 font-bold uppercase tracking-[0.25em] text-[10px]">Access Biological Interface</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-3">Node Identity</label>
            <div className="relative group">
              <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="identity@arogyam.io"
                className="w-full bg-slate-50/50 border border-slate-100 rounded-[1.75rem] py-6 pl-16 pr-8 text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 focus:bg-white transition-all font-bold text-base shadow-inner group-hover:border-slate-200"
              />
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center px-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Passcode</label>
              <button type="button" className="text-[10px] font-black text-emerald-600 hover:text-emerald-500 transition-colors uppercase tracking-widest">Restore Link</button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50/50 border border-slate-100 rounded-[1.75rem] py-6 pl-16 pr-8 text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 focus:bg-white transition-all font-bold text-base shadow-inner group-hover:border-slate-200"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-6 rounded-[1.75rem] shadow-2xl shadow-slate-200 transition-all flex items-center justify-center gap-4 group active:scale-[0.98] disabled:opacity-50 uppercase tracking-[0.25em] text-xs"
          >
            {isLoading ? (
              // Fix: Added missing Loader2 component from lucide-react
              <Loader2 className="w-7 h-7 animate-spin text-emerald-400" />
            ) : (
              <>
                Initiate Interface
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-16 flex items-center gap-4 justify-center text-[10px] font-black text-slate-300 uppercase tracking-[0.6em]">
          <ShieldCheck className="w-5 h-5 text-emerald-100" /> Secure Protocol
        </div>
      </div>
    </div>
  );
};

export default Login;