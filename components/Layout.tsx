
import React from 'react';
import { NAVIGATION_ITEMS } from '../constants';
import { Bell, ShieldCheck } from 'lucide-react';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({ activeTab, setActiveTab, children }) => {
  return (
    <div className="min-h-screen flex bg-slate-950 text-slate-100">
      {/* Institutional Sidebar */}
      <aside className="w-72 border-r border-slate-900 flex flex-col fixed inset-y-0 z-50 bg-slate-950">
        <div className="p-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all bg-indigo-600 shadow-indigo-500/20">
              <span className="text-xl font-black text-white">A</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tighter uppercase leading-none text-white">AlphaJournal</h1>
              <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase">Enterprise</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-1.5 mt-4">
          {NAVIGATION_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-2xl text-[13px] font-bold transition-all group ${
                activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-900 hover:text-slate-200'
              }`}
            >
              <span className={`transition-colors ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`}>
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-8">
           <div className="p-5 rounded-3xl border border-slate-800 bg-slate-900/50 text-center space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Process Score</p>
              <p className="text-3xl font-black text-indigo-500">92%</p>
              <div className="flex items-center justify-center gap-1">
                 <ShieldCheck size={10} className="text-emerald-500" />
                 <span className="text-[9px] font-bold text-slate-400 uppercase">Verified Edge</span>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-72 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-16">
          <div className="space-y-1">
            <h2 className="text-4xl font-black tracking-tighter uppercase text-white">
              {NAVIGATION_ITEMS.find(i => i.id === activeTab)?.label}
            </h2>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <div className="w-2 h-2 rounded-full animate-pulse bg-emerald-500"></div>
              Network Status: <span className="text-slate-400">Optimal Execution</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-3.5 rounded-2xl border border-slate-800 bg-slate-900 text-slate-500">
              <Bell size={18} />
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
