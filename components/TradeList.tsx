
import React, { useState } from 'react';
import { Trade, TradeType } from '../types';
import { Search, Filter, MoreHorizontal, ArrowRight } from 'lucide-react';

interface Props {
  trades: Trade[];
}

export const TradeList: React.FC<Props> = ({ trades }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTrades = trades.filter(t => 
    t.instrument.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.strategyName.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-8 pb-20 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row gap-8 justify-between items-center">
        <div className="relative w-full md:w-[450px] group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={22} />
          <input 
            type="text" 
            placeholder="Search instrument or strategy protocol..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-[1.5rem] pl-14 pr-6 py-4.5 outline-none focus:ring-4 focus:ring-indigo-500/10 shadow-sm transition-all text-white font-semibold"
          />
        </div>
        <div className="flex items-center gap-5">
          <button className="bg-slate-900 border border-slate-800 px-8 py-4.5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-3 text-slate-400 hover:text-white transition-all shadow-sm">
            <Filter size={18} />
            Structural Filters
          </button>
        </div>
      </div>

      <div className="premium-card overflow-hidden bg-slate-950">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50">
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Date</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Instrument</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Position</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Protocol</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Execution Vector</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Net Alpha</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">R-Unit</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Discipline</th>
                <th className="px-10 py-7 font-black text-slate-400 uppercase tracking-widest text-[10px]">Meta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredTrades.map((t) => (
                <tr key={t.id} className="hover:bg-slate-900/50 transition-colors group">
                  <td className="px-10 py-7 whitespace-nowrap text-slate-500 font-bold mono text-xs">{t.date}</td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className="font-black text-white uppercase tracking-tighter text-base leading-none mb-1">{t.instrument}</div>
                    <div className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{t.exchange} • {t.timeframe}</div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest ${t.tradeType === TradeType.Long ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
                      {t.tradeType}
                    </span>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className="text-slate-300 font-black text-xs uppercase tracking-tight leading-none mb-1">{t.strategyName}</div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{t.setupType}</div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className="flex items-center gap-3 mono text-xs font-bold">
                      <span className="text-slate-500">{t.entryPrice.toLocaleString()}</span>
                      <ArrowRight size={12} className="text-indigo-400" />
                      <span className="text-white">{t.exitPrice.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className={`font-black mono text-lg tracking-tighter leading-none ${t.netPnL > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {t.netPnL > 0 ? '+' : ''}{t.netPnL.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className={`font-black mono text-lg tracking-tighter leading-none ${t.rMultiple > 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {t.rMultiple}R
                    </div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className="w-20 bg-slate-800 h-2.5 rounded-full overflow-hidden p-0.5">
                        <div className="bg-indigo-500 h-full rounded-full transition-all duration-1000" style={{ width: `${t.disciplineScore}%` }}></div>
                      </div>
                      <span className="text-[11px] font-black text-slate-400">{t.disciplineScore}%</span>
                    </div>
                  </td>
                  <td className="px-10 py-7 whitespace-nowrap">
                    <button className="text-slate-500 hover:text-indigo-400 transition-colors p-2 hover:bg-slate-900 rounded-xl">
                      <MoreHorizontal size={22} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTrades.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-10 py-24 text-center">
                    <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Search size={24} className="text-slate-700" />
                    </div>
                    <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[11px]">Neural Ledger Empty</p>
                    <p className="text-slate-600 text-xs font-medium mt-3">Execute a high-conviction session to begin mapping performance.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
