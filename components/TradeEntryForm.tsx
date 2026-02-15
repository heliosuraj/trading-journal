
import React, { useState, useEffect } from 'react';
import { AssetClass, TradeType, SetupType, MarketCondition, Trade } from '../types';
import { STRATEGIES, EMOTIONS_LIST, EXTERNAL_INFLUENCES } from '../constants';
import { calculateTradeMetrics } from '../utils/calculations';
import { Save, AlertTriangle, Info, Brain, Zap, Target, TrendingDown } from 'lucide-react';

interface Props {
  onSave: (trade: Trade) => void;
}

export const TradeEntryForm: React.FC<Props> = ({ onSave }) => {
  const [formData, setFormData] = useState<Partial<Trade>>({
    date: new Date().toISOString().split('T')[0],
    assetClass: AssetClass.Equity,
    tradeType: TradeType.Long,
    setupType: SetupType.Breakout,
    confidence: 5,
    stressLevel: 3,
    sleepQuality: 7,
    externalInfluence: 'None',
    isRuleBased: true,
    movedSL: false,
    exitedEarly: false,
    emotionsBefore: [],
    emotionsDuring: '',
    emotionsAfter: '',
    mistakes: [],
    isAGrade: false,
    marketCondition: MarketCondition.Trending,
    exchange: 'NSE',
    timeframe: '15m',
    strategyName: STRATEGIES[0],
    entryPrice: 0,
    stopLoss: 0,
    target: 0,
    exitPrice: 0,
    positionSize: 0,
    brokerage: 0,
    riskPct: 1,
    lessons: ''
  });

  const [calculated, setCalculated] = useState<Partial<Trade>>({});

  useEffect(() => {
    setCalculated(calculateTradeMetrics(formData));
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTrade = {
      ...formData,
      ...calculated,
      id: crypto.randomUUID()
    } as Trade;
    onSave(finalTrade);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'number' ? parseFloat(value) : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const toggleEmotion = (emotion: string) => {
    setFormData(prev => {
      const current = prev.emotionsBefore || [];
      return {
        ...prev,
        emotionsBefore: current.includes(emotion) 
          ? current.filter(e => e !== emotion) 
          : [...current, emotion]
      };
    });
  };

  const inputClasses = "w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500/10 outline-none text-sm font-semibold text-white transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* SECTION: CORE EXECUTION DATA */}
      <div className="premium-card p-10 bg-slate-900/50">
        <h3 className="text-xl font-black uppercase tracking-tighter mb-10 flex items-center gap-3 text-indigo-400">
          <Target size={24} />
          Execution Vector
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Execution Date</label>
            <input type="date" name="date" value={formData.date} onChange={handleInputChange} className={inputClasses} required />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Symbol / Instrument</label>
            <input type="text" name="instrument" placeholder="e.g. BTCUSDT" onChange={handleInputChange} className={inputClasses} required />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Strategy Protocol</label>
            <select name="strategyName" value={formData.strategyName} onChange={handleInputChange} className={inputClasses}>
              {STRATEGIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Direction</label>
            <div className="flex bg-slate-950 rounded-xl p-1.5 border border-slate-800 h-[46px]">
              <button type="button" onClick={() => setFormData({...formData, tradeType: TradeType.Long})} className={`flex-1 rounded-lg text-[11px] font-black uppercase transition-all ${formData.tradeType === TradeType.Long ? 'bg-emerald-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}>Long</button>
              <button type="button" onClick={() => setFormData({...formData, tradeType: TradeType.Short})} className={`flex-1 rounded-lg text-[11px] font-black uppercase transition-all ${formData.tradeType === TradeType.Short ? 'bg-rose-500 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}>Short</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mt-10">
          {['entryPrice', 'stopLoss', 'target', 'exitPrice', 'positionSize', 'brokerage'].map((field) => (
            <div key={field} className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-tight">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input type="number" name={field} step="any" onChange={handleInputChange} className={inputClasses} required={field !== 'brokerage'} />
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap gap-16">
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Risk:Reward Potential</span>
              <span className="text-3xl font-black mono text-white tracking-tighter">{calculated.rrRatio || '0.00'}</span>
           </div>
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Realized R-Multiple</span>
              <span className={`text-3xl font-black mono tracking-tighter ${Number(calculated.rMultiple) > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {calculated.rMultiple ? `${calculated.rMultiple}R` : '0.00R'}
              </span>
           </div>
           <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">Net Realized Alpha</span>
              <span className={`text-3xl font-black mono tracking-tighter ${Number(calculated.netPnL) > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                {calculated.netPnL ? (calculated.netPnL > 0 ? '+' : '') + calculated.netPnL.toLocaleString() : '0.00'}
              </span>
           </div>
        </div>
      </div>

      {/* SECTION: EMOTIONAL INTELLIGENCE */}
      <div className="premium-card p-10 relative overflow-hidden bg-slate-950">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
           <Brain size={200} />
        </div>
        
        <h3 className="text-xl font-black uppercase tracking-tighter mb-10 flex items-center gap-3 text-indigo-400">
          <Brain size={24} />
          Biological Telemetry
        </h3>
        
        <div className="space-y-12">
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 block">Pre-Execution Neural State</label>
            <div className="flex flex-wrap gap-3">
              {EMOTIONS_LIST.map(e => (
                <button
                  key={e}
                  type="button"
                  onClick={() => toggleEmotion(e)}
                  className={`px-6 py-3 rounded-2xl text-[11px] font-black transition-all border ${
                    formData.emotionsBefore?.includes(e) 
                      ? 'bg-indigo-600 border-indigo-500 text-white shadow-xl shadow-indigo-500/20' 
                      : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-200'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-12">
              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Neural Stress Gradient</label>
                  <span className={`text-xs font-black mono px-4 py-1.5 rounded-xl bg-slate-900 ${Number(formData.stressLevel) > 7 ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {formData.stressLevel}/10
                  </span>
                </div>
                <input type="range" min="1" max="10" name="stressLevel" value={formData.stressLevel} onChange={handleInputChange} className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500" />
              </div>

              <div className="space-y-5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Cognitive Recovery (Sleep)</label>
                  <span className="text-xs font-black text-indigo-400 mono bg-slate-900 px-4 py-1.5 rounded-xl">{formData.sleepQuality} Hours</span>
                </div>
                <input type="range" min="1" max="12" name="sleepQuality" value={formData.sleepQuality} onChange={handleInputChange} className="w-full h-2.5 bg-slate-800 rounded-full appearance-none cursor-pointer accent-indigo-500" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">External Alpha Influences</label>
                <select name="externalInfluence" value={formData.externalInfluence} onChange={handleInputChange} className={inputClasses}>
                  {EXTERNAL_INFLUENCES.map(inf => <option key={inf} value={inf}>{inf}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">In-Trade Psychology</label>
                    <input type="text" name="emotionsDuring" value={formData.emotionsDuring} onChange={handleInputChange} placeholder="e.g. Rational" className={inputClasses} />
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Post-Trade Reflection</label>
                    <input type="text" name="emotionsAfter" value={formData.emotionsAfter} onChange={handleInputChange} placeholder="e.g. Analytical" className={inputClasses} />
                 </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-800">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-8 block">Execution Discipline Protocols</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Neural Discipline', sub: 'Strictly Rule-Based?', key: 'isRuleBased', icon: <Zap size={16}/> },
                { label: 'Risk Preservation', sub: 'Maintained Stop Loss?', key: 'movedSL', icon: <AlertTriangle size={16}/>, invert: true },
                { label: 'Patience Integrity', sub: 'Avoided Early Exit?', key: 'exitedEarly', icon: <TrendingDown size={16}/>, invert: true }
              ].map(item => {
                const isActive = item.invert ? !formData[item.key as keyof Trade] : formData[item.key as keyof Trade];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setFormData({...formData, [item.key]: !formData[item.key as keyof Trade]})}
                    className={`p-6 rounded-[1.5rem] border transition-all flex items-center justify-between group ${isActive ? 'bg-indigo-900/20 border-indigo-500/50 text-indigo-400 shadow-sm' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-slate-300'}`}
                  >
                    <div className="flex flex-col items-start">
                       <span className="text-[13px] font-black uppercase tracking-tight leading-none mb-1">{item.label}</span>
                       <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">{item.sub}</span>
                    </div>
                    <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${isActive ? 'bg-indigo-500 border-indigo-400 text-white' : 'border-slate-700'}`}>
                       {isActive && item.icon}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* FINAL REFLECTIONS */}
      <div className="premium-card p-10 bg-slate-950">
         <h3 className="text-xl font-black uppercase tracking-tighter mb-10 flex items-center gap-3 text-indigo-400">
          <Info size={24} />
          Structural Post-Mortem
        </h3>
        <div className="space-y-10">
           <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Neural Pattern Ledger</label>
              <textarea name="lessons" value={formData.lessons} onChange={handleInputChange} rows={4} placeholder="Deconstruct technical alpha leaks and biological variances encountered during the session..." className={`${inputClasses} resize-none min-h-[160px] pt-5`} />
           </div>
           <div className="flex items-center gap-5 p-6 bg-slate-900 border border-slate-800 rounded-3xl group cursor-pointer transition-all">
              <input type="checkbox" id="agrade" checked={formData.isAGrade} onChange={(e) => setFormData({...formData, isAGrade: e.target.checked})} className="w-6 h-6 rounded-lg bg-slate-950 border-slate-700 text-indigo-500 focus:ring-indigo-500 cursor-pointer shadow-sm" />
              <div className="flex flex-col">
                <label htmlFor="agrade" className="text-sm font-black text-indigo-400 cursor-pointer uppercase tracking-widest leading-none">Institutional A-Grade Setup</label>
                <span className="text-[10px] font-bold text-slate-500 uppercase mt-1">Confirmed structural edge with zero biological variance</span>
              </div>
           </div>
        </div>
      </div>

      <div className="flex justify-end pt-6">
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-16 py-6 rounded-[2rem] font-black tracking-[0.2em] uppercase transition-all shadow-2xl shadow-indigo-500/30 flex items-center gap-5 text-lg border-b-4 border-indigo-800 active:border-b-0 active:translate-y-1">
          <Save size={28} />
          Commit to Alpha Ledger
        </button>
      </div>
    </form>
  );
};
