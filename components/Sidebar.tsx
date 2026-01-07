
import React from 'react';
import { NavTab } from '../types';
import { 
  LayoutDashboard, 
  Dumbbell, 
  Utensils, 
  Moon, 
  Calculator, 
  MessageSquare,
  Leaf,
  UserCircle,
  ArrowRight
} from 'lucide-react';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: NavTab.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: NavTab.WORKOUT, label: 'Workouts', icon: Dumbbell },
    { id: NavTab.DIET, label: 'Diet Planning', icon: Utensils },
    { id: NavTab.MEDITATION, label: 'Mindfulness', icon: Moon },
    { id: NavTab.BMI, label: 'Bio Tracker', icon: Calculator },
    { id: NavTab.CHAT, label: 'AI Health Hub', icon: MessageSquare },
    { id: NavTab.PROFILE, label: 'Profile', icon: UserCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-white border-r border-slate-100 flex flex-col z-50 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      <div className="p-10 flex items-center gap-4">
        <div className="bg-emerald-600 p-2.5 rounded-[1.25rem] shadow-xl shadow-emerald-200/50 group transition-transform hover:rotate-6">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold tracking-tighter text-slate-900 leading-none">
            Arogyam
          </h1>
          <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mt-1.5">Holistic AI</p>
        </div>
      </div>

      <nav className="flex-1 px-6 space-y-1.5 mt-4">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full group relative flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-2xl shadow-slate-300 translate-x-1'
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110 group-hover:rotate-12'}`} />
                <span className="font-bold text-sm tracking-tight">{item.label}</span>
              </div>
              {isActive && (
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-[0_0_12px_rgba(52,211,153,0.8)]"></div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-8">
        <div className="bg-slate-900 rounded-[2rem] p-6 text-white relative overflow-hidden group cursor-pointer hover:shadow-xl hover:shadow-emerald-900/10 transition-all">
          <div className="relative z-10">
            <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2">Upgrade</h4>
            <p className="text-sm font-bold mb-4 leading-relaxed">Access Bio-Hacking and Veo 3.1 Vision.</p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest group-hover:gap-3 transition-all">
              Learn More <ArrowRight className="w-3 h-3" />
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl group-hover:scale-125 transition-transform"></div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;