
import React, { useState, useEffect, useMemo } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TradeEntryForm } from './components/TradeEntryForm';
import { TradeList } from './components/TradeList';
import { RiskManager } from './components/RiskManager';
import { PortfolioModule } from './components/PortfolioModule';
import { Trade } from './types';
import { aggregateStats } from './utils/calculations';
import { BrainCircuit, BookOpenCheck, Sparkles, Activity } from 'lucide-react';
import { analyzeTradingMistakes } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard'); 
  const [trades, setTrades] = useState<Trade[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('alpha_trades_v3_fintech');
    if (saved) {
      setTrades(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('alpha_trades_v3_fintech', JSON.stringify(trades));
  }, [trades]);

  const stats = useMemo(() => aggregateStats(trades), [trades]);

  const handleSaveTrade = (trade: Trade) => {
    setTrades(prev => [...prev, trade]);
    setActiveTab('journal');
  };

  const handleAIAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzeTradingMistakes(trades);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && <Dashboard trades={trades} stats={stats} />}
      {activeTab === 'portfolio' && <PortfolioModule />}
      
      {activeTab === 'new-trade' && (
        <div className="max-w-5xl mx-auto">
          <TradeEntryForm onSave={handleSaveTrade} />
        </div>
      )}
      
      {activeTab === 'journal' && <TradeList trades={trades} />}
      
      {activeTab === 'risk' && <RiskManager />}

      {activeTab === 'analytics' && (
        <div className="space-y-10 max-w-5xl mx-auto">
          <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-[2.5rem] p-12 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
             <div className="absolute -top-10 -right-10 opacity-10 pointer-events-none">
                <BrainCircuit size={400} />
             </div>
            <div className="space-y-8 flex-1 relative z-10">
              <div className="flex items-center gap-3 text-indigo-400 font-black uppercase tracking-[0.3em] text-[10px]">
                <Activity size={18} />
                Behavioral Intelligence Engine
              </div>
              <h3 className="text-5xl font-black tracking-tighter text-white uppercase leading-none">Neural Insight Engine</h3>
              <p className="text-slate-400 text-xl leading-relaxed max-w-2xl font-medium">
                Deep-analyze your execution DNA. Our fintech model identifies the subtle intersection between your psychological state and market performance.
              </p>
              <button 
                onClick={handleAIAnalysis}
                disabled={trades.length < 3 || isAnalyzing}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-12 py-5 rounded-[2rem] font-black uppercase tracking-widest transition-all disabled:opacity-30 flex items-center gap-4 shadow-xl shadow-indigo-500/30 active:scale-95 text-sm"
              >
                {isAnalyzing ? 'Mapping Execution Biases...' : 'Generate Neural Report'}
                {!isAnalyzing && <Sparkles size={22} />}
              </button>
            </div>
          </div>

          {aiAnalysis && (
            <div className="premium-card p-12 shadow-none animate-in slide-in-from-top-6 duration-700 bg-slate-950">
               <div className="prose max-w-none prose-slate prose-invert">
                 <div className="flex items-center gap-5 mb-10 pb-6 border-b border-slate-800">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                       <BrainCircuit size={32} />
                    </div>
                    <div>
                       <h4 className="text-3xl font-black text-white uppercase tracking-tighter leading-none">Behavioral Analysis Report</h4>
                       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em]">Engineered Intelligence Analysis</span>
                    </div>
                 </div>
                 <div className="text-slate-300 leading-relaxed whitespace-pre-wrap font-medium text-lg font-sans">
                    {aiAnalysis}
                 </div>
               </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'review' && (
        <div className="premium-card p-20 text-center space-y-10 max-w-4xl mx-auto relative overflow-hidden bg-slate-950">
          <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>
          <div className="w-28 h-28 bg-indigo-600/10 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-inner">
            <BookOpenCheck size={56} className="text-indigo-500" />
          </div>
          <div className="space-y-4">
            <h3 className="text-5xl font-black text-white uppercase tracking-tighter">Performance Audit</h3>
            <p className="text-slate-400 text-xl leading-relaxed max-w-2xl mx-auto font-medium">
              Synchronize your weekly session outcomes. Contrast realized returns against benchmarks to calibrate your structural edge.
            </p>
          </div>
          <button className="bg-indigo-600 text-white px-14 py-6 rounded-[2rem] font-black uppercase tracking-widest hover:bg-indigo-500 shadow-2xl shadow-indigo-500/20 transition-all text-sm active:translate-y-1">
            Initialize Weekend Protocol
          </button>
        </div>
      )}
    </Layout>
  );
};

export default App;
