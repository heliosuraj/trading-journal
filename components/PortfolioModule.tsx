
import React from 'react';
import { AssetClass } from '../types';
import { StatCard } from './ui/StatCard';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Briefcase, BarChart3, PieChart as PieIcon, Globe } from 'lucide-react';

export const PortfolioModule: React.FC = () => {
  const allocationData = [
    { name: 'Equity', value: 45, color: '#6366f1' },
    { name: 'Crypto', value: 25, color: '#10b981' },
    { name: 'Forex', value: 20, color: '#14b8a6' },
    { name: 'Commodity', value: 10, color: '#f59e0b' },
  ];

  const holdings = [
    { symbol: 'RELIANCE', asset: AssetClass.Equity, qty: 150, avg: 2840, cur: 2984, pnl: 21600, pnlPct: 5.1 },
    { symbol: 'BTC', asset: AssetClass.Crypto, qty: 0.12, avg: 52000, cur: 63241, pnl: 1348.9, pnlPct: 21.6 },
    { symbol: 'XAU/USD', asset: AssetClass.Commodity, qty: 10, avg: 2280, cur: 2342, pnl: 620, pnlPct: 2.7 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700 pb-20">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <StatCard label="Net Asset Value" value="$128,450" subValue="+$2,410 Session Alpha" trend="up" icon={<Briefcase size={12}/>} />
        <StatCard label="Realized Gains" value="$12,300" subValue="Target Velocity: 82%" trend="up" icon={<BarChart3 size={12}/>} />
        <StatCard label="Margin Utilization" value="18.4%" subValue="Structural Limit: 50%" trend="neutral" icon={<PieIcon size={12}/>} />
        <StatCard label="Systemic ROI" value="+1.84%" subValue="Beta Coefficient: 0.92" trend="up" icon={<Globe size={12}/>} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 premium-card p-10 bg-slate-950">
          <h3 className="text-xl font-black uppercase tracking-tighter mb-10 text-white">Active Capital Deployment</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] border-b border-slate-800">
                  <th className="pb-6">Instrument Vector</th>
                  <th className="pb-6">Volume</th>
                  <th className="pb-6">Avg Inception</th>
                  <th className="pb-6">Market Vector</th>
                  <th className="pb-6 text-right">Unrealized P&L</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {holdings.map(h => (
                  <tr key={h.symbol} className="hover:bg-slate-900/50 transition-all group">
                    <td className="py-7">
                      <div className="font-black text-white uppercase tracking-tighter text-lg">{h.symbol}</div>
                      <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">{h.asset}</div>
                    </td>
                    <td className="py-7 font-black text-slate-300 mono">{h.qty}</td>
                    <td className="py-7 font-black text-slate-500 mono">{h.avg.toLocaleString()}</td>
                    <td className="py-7 font-black text-white mono text-lg">{h.cur.toLocaleString()}</td>
                    <td className="py-7 text-right">
                      <div className={`font-black text-xl mono leading-none ${h.pnl >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                        {h.pnl > 0 ? '+' : ''}{h.pnl.toLocaleString()}
                      </div>
                      <div className={`text-[12px] font-black mt-1 ${h.pnl >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {h.pnlPct}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="premium-card p-10 flex flex-col items-center justify-between bg-slate-950 shadow-2xl">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] self-start mb-6">Structural Allocation</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={allocationData} innerRadius={80} outerRadius={110} paddingAngle={10} dataKey="value" stroke="none">
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ border: 'none', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backgroundColor: '#020617', color: 'white' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-8 w-full mt-10">
            {allocationData.map(item => (
              <div key={item.name} className="flex items-center gap-4 group cursor-pointer">
                <div className="w-4 h-4 rounded-lg shadow-sm group-hover:scale-110 transition-transform" style={{ backgroundColor: item.color }}></div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{item.name}</span>
                  <span className="text-base font-black text-white">{item.value}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
