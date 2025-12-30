
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import WorkoutPlanner from './components/WorkoutPlanner';
import DietPlanner from './components/DietPlanner';
import MeditationHub from './components/MeditationHub';
import BMICalculator from './components/BMICalculator';
import AIAssistant from './components/AIAssistant';
import Profile from './components/Profile';
import Login from './components/Login';
import { NavTab, UserProfile } from './types';
import { Bell, Search, User, Leaf, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTab>(NavTab.DASHBOARD);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Alex Johnson',
    email: 'alex.j@arogyam.io',
    weight: 75,
    height: 180,
    age: 28,
    gender: 'Male',
    activityLevel: 'Moderate',
    goal: 'Muscle Gain',
    subscription: 'Premium'
  });

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab(NavTab.DASHBOARD);
  };

  const renderContent = () => {
    switch (activeTab) {
      case NavTab.DASHBOARD: return <Dashboard />;
      case NavTab.WORKOUT: return <WorkoutPlanner />;
      case NavTab.DIET: return <DietPlanner />;
      case NavTab.MEDITATION: return <MeditationHub />;
      case NavTab.BMI: return <BMICalculator />;
      case NavTab.CHAT: return <AIAssistant />;
      case NavTab.PROFILE: return <Profile profile={userProfile} onSave={setUserProfile} />;
      default: return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200 animate-in fade-in duration-700">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-64 p-10">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar */}
          <header className="flex justify-between items-center mb-10">
            <div className="relative w-96 hidden lg:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search routines, meals, articles..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-2.5 pl-12 pr-4 text-sm text-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-xl shadow-black/20"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors shadow-lg shadow-black/20">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-slate-900"></span>
              </button>

              <button 
                onClick={handleLogout}
                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-950/30 transition-all shadow-lg shadow-black/20 group"
                title="Logout"
              >
                <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
              
              <div 
                onClick={() => setActiveTab(NavTab.PROFILE)}
                className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl shadow-lg shadow-black/20 cursor-pointer hover:bg-slate-800 transition-colors"
              >
                 <div className="text-right">
                    <p className="text-sm font-bold text-slate-200 leading-none">{userProfile.name}</p>
                    <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">{userProfile.subscription}</p>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-emerald-400" />
                 </div>
              </div>
            </div>
          </header>

          {/* Dynamic Content */}
          <div className="relative">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Persistent Mobile Warning */}
      <div className="md:hidden fixed inset-0 bg-slate-950 z-[100] flex flex-col items-center justify-center p-8 text-center">
         <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/10 border border-emerald-500/20">
            <Leaf className="w-10 h-10 text-emerald-400" />
         </div>
         <h1 className="text-2xl font-black text-slate-100 mb-2">Desktop View Required</h1>
         <p className="text-slate-400 font-medium">For the best holistic health management experience, please access Arogyam on a larger screen.</p>
      </div>
    </div>
  );
};

export default App;