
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
  UserCircle
} from 'lucide-react';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: NavTab.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: NavTab.WORKOUT, label: 'Workouts', icon: Dumbbell },
    { id: NavTab.DIET, label: 'Diet Plan', icon: Utensils },
    { id: NavTab.MEDITATION, label: 'Mindfulness', icon: Moon },
    { id: NavTab.BMI, label: 'BMI Tracker', icon: Calculator },
    { id: NavTab.CHAT, label: 'AI Coach', icon: MessageSquare },
    { id: NavTab.PROFILE, label: 'Profile', icon: UserCircle },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-lg shadow-lg shadow-emerald-900/20">
          <Leaf className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          Arogyam
        </h1>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-lg shadow-black/20'
                : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-emerald-400' : ''}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Daily Quote</p>
          <p className="text-sm text-slate-400 italic">"Health is the greatest wealth."</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;