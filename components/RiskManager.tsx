
import React, { useState } from 'react';
import { ShieldAlert, Calculator, TrendingUp, ShieldCheck } from 'lucide-react';

export const RiskManager: React.FC = () => {
  const [capital, setCapital] = useState(1000000); 
  const [riskPct, setRiskPct] = useState(1);
  const [entry, setEntry] = useState(0);
  const [sl, setSl] = useState(0);

  const riskAmount = (capital * riskPct) / 100;
  const riskPerUnit = Math.abs(entry - sl);
  const quantity = riskPerUnit > 0 ? Math.floor(riskAmount / riskPerUnit) : 0;

  const inputClasses = "w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-5 outline-none focus:ring-2 focus:ring-indigo-500/10 mono text-xl font-black text-white transition-all shadow-sm";

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-20 animate-in fade-in duration-700">
      <div className="premium-card p-12 bg-slate-950">
        <div className="flex items-center gap-6 mb-16">
          <div className="p-5 bg-indigo-600/10 rounded-3xl text-indigo-400 shadow-inner">
            <Calculator size={36} />
          </div>
          <div>
            <h3 className="text-4xl font-black uppercase tracking-tighter text-white">Structural Position Sizing</h3>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">Scale with mathematical certainty. Protect the principal vector.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block">Active Trading Capital Portfolio</label>
              <input type="number" value={capital} onChange={(e) => setCapital(Number(e.target.value))} className={inputClasses} />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block">Risk Exposure Profile (%)</label>
              <div className="flex items-center gap-5">
                 <input type="number" value={riskPct} step="0.1" onChange={(e) => setRiskPct(Number(e.target.value))} className={inputClasses} />
                 <span className="text-3xl font-black text-indigo-400 tracking-tighter">%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block">Entry Vector</label>
                <input type="number" value={entry} onChange={(e) => setEntry(Number(e.target.value))} className={inputClasses} placeholder="0.00" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] block">Termination Point (SL)</label>
                <input type="number" value={sl} onChange={(e) => setSl(Number(e.target.value))} className={`${inputClasses} border-rose-900/40 text-rose-500`} placeholder="0.00" />
              </div>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 rounded-[3rem] p-12 flex flex-col justify-center text-center space-y-10 shadow-inner relative overflow-hidden">
            <div className="absolute -top-16 -right-16 opacity-10 pointer-events-none">
                <TrendingUp size={300} />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-[0.4em] mb-6">Structural Execution Quantity</p>
              <h4 className="text-8xl font-black text-indigo-500 tracking-tighter mono leading-none">{quantity.toLocaleString()}</h4>
              <p className="text-sm font-black text-indigo-400 uppercase tracking-[0.2em] mt-6 bg-indigo-500/10 inline-block px-4 py-1.5 rounded-full border border-indigo-500/20">Units Required for Alpha Correlation</p>
            </div>
            <div className="pt-12 border-t border-slate-800 grid grid-cols-2 gap-10 relative z-10">
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Risk Liability</p>
                <p className="text-3xl font-black mono text-rose-500">-{riskAmount.toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Risk per Vector</p>
                <p className="text-3xl font-black mono text-white">{riskPerUnit.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="premium-card p-12 border-l-[12px] border-rose-500 group hover:translate-y-[-6px] transition-all bg-slate-950">
            <div className="flex items-center gap-5 mb-8 text-rose-500">
               <ShieldAlert size={32} />
               <h4 className="font-black uppercase text-2xl tracking-tighter">Neural Risk Protocols</h4>
            </div>
            <ul className="space-y-6">
               {[
                 `Max Session Drawdown: Risking ${(capital * 0.03).toLocaleString()} (3% Threshold)`,
                 `Consecutive Loss Integrity: 3 Termination Lock`,
                 `Biological Alpha Lock: Stress Gradient > 8/10`
               ].map((rule, i) => (
                 <li key={i} className="flex items-start gap-4 text-[15px] font-bold text-slate-400 group-hover:text-slate-200 transition-colors">
                    <div className="w-3 h-3 rounded-full bg-rose-500 mt-1.5 flex-shrink-0 shadow-sm"></div>
                    {rule}
                 </li>
               ))}
            </ul>
         </div>

         <div className="premium-card p-12 border-l-[12px] border-emerald-500 group hover:translate-y-[-6px] transition-all bg-slate-950">
            <div className="flex items-center gap-5 mb-8 text-emerald-500">
               <TrendingUp size={32} />
               <h4 className="font-black uppercase text-2xl tracking-tighter">Alpha Projection Model</h4>
            </div>
            <div className="space-y-4">
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Estimated Compounded Returns (100 Sessions)</p>
               <div className="text-6xl font-black text-white mono tracking-tighter leading-none">
                  +{(capital * 1.4).toLocaleString()}
               </div>
               <div className="flex items-center gap-3 text-[11px] font-black text-emerald-500 uppercase mt-8 bg-emerald-500/10 inline-flex px-4 py-2 rounded-xl border border-emerald-500/20">
                  <ShieldCheck size={18} /> Edge Expectancy: 1.4R Coefficient
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
