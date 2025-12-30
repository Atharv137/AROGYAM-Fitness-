
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, Leaf, ShieldCheck } from 'lucide-react';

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
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Cinematic background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-900/20 rounded-full blur-[150px] opacity-40"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-900/20 rounded-full blur-[150px] opacity-40"></div>

      <div className="w-full max-w-md bg-slate-900 rounded-[3rem] shadow-3xl shadow-black border border-slate-800 p-12 relative z-10 animate-in fade-in zoom-in duration-700">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-500/10 rounded-[2rem] border border-emerald-500/20 shadow-2xl mb-8 group transition-transform hover:scale-105">
            <Leaf className="w-12 h-12 text-emerald-400" />
          </div>
          <h1 className="text-4xl font-black text-slate-100 tracking-tighter mb-3">Welcome to Arogyam</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Biometric Optimization Interface</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] ml-2">Access Email</label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="identity@arogyam.io"
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 pl-14 pr-6 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-slate-950 transition-all font-bold text-sm shadow-inner"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center px-2">
              <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Passphrase</label>
              <button type="button" className="text-[10px] font-black text-emerald-600 hover:text-emerald-400 transition-colors uppercase tracking-widest">Restore Link</button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-emerald-500 transition-colors" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl py-5 pl-14 pr-6 text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-slate-950 transition-all font-bold text-sm shadow-inner"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black py-5 rounded-2xl shadow-2xl shadow-emerald-950/40 transition-all flex items-center justify-center gap-3 group active:scale-[0.98] disabled:opacity-50 uppercase tracking-[0.2em] text-xs"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-4 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></div>
            ) : (
              <>
                Initiate Interface
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-slate-800">
          <p className="text-center text-xs text-slate-600 font-bold uppercase tracking-widest">
            First Synchronization? <button className="text-emerald-500 font-black hover:text-emerald-400 ml-1">Establish Node</button>
          </p>
        </div>

        <div className="mt-12 flex items-center gap-3 justify-center text-[10px] font-black text-slate-700 uppercase tracking-[0.5em]">
          <ShieldCheck className="w-4 h-4 text-emerald-900" /> Secure Protocol
        </div>
      </div>
    </div>
  );
};

export default Login;