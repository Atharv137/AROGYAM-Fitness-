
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
import { Bell, Search, User, Leaf, LogOut, Settings } from 'lucide-react';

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
    const content = (() => {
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
    })();
    
    return <div key={activeTab} className="animate-section">{content}</div>;
  };

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-72 p-10 lg:p-14">
        <div className="max-w-7xl mx-auto">
          {/* Top Bar - Ultra Clean */}
          <header className="flex justify-between items-center mb-12">
            <div className="flex-1 max-w-xl hidden lg:block">
              <div className="group relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Ask Arogyam anything..." 
                  className="w-full bg-white border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm text-slate-700 focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500/50 outline-none transition-all shadow-sm"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button className="relative p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all shadow-sm active:scale-90">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>
                <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm active:scale-90">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              <div className="h-10 w-px bg-slate-200 mx-2"></div>
              
              <div 
                onClick={() => setActiveTab(NavTab.PROFILE)}
                className="flex items-center gap-4 bg-white border border-slate-100 p-1.5 pr-5 rounded-2xl shadow-sm cursor-pointer hover:border-emerald-200 hover:bg-emerald-50/10 transition-all group"
              >
                 <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
                    <User className="w-6 h-6 text-emerald-400" />
                 </div>
                 <div className="hidden sm:block">
                    <p className="text-sm font-bold text-slate-900 leading-tight">{userProfile.name}</p>
                    <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-0.5">{userProfile.subscription}</p>
                 </div>
              </div>
              
              <button 
                onClick={handleLogout}
                className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-all shadow-sm active:scale-90"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Dynamic Content */}
          <div className="relative min-h-[calc(100vh-200px)]">
            {renderContent()}
          </div>
        </div>
      </main>

      {/* Mobile Block with Style */}
      <div className="md:hidden fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center p-12 text-center">
         <div className="w-24 h-24 bg-emerald-50 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-2xl shadow-emerald-100 animate-bounce">
            <Leaf className="w-12 h-12 text-emerald-500" />
         </div>
         <h1 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter">Desktop Required</h1>
         <p className="text-slate-500 font-medium leading-relaxed">For a professional health experience, Arogyam is best viewed on a larger screen.</p>
      </div>
    </div>
  );
};

export default App;