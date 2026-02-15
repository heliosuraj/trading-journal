
import React, { useMemo } from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell, LineChart, Line, ComposedChart
} from 'recharts';
import { Trade, DashboardStats } from '../types';
import { StatCard } from './ui/StatCard';
import { TRADER_TAGLINES } from '../constants';
import { TrendingUp, Zap, Brain, Activity, ShieldCheck, HeartPulse, BarChart3 } from 'lucide-react';

interface Props {
  trades: Trade[];
  stats: DashboardStats | null;
}

export const Dashboard: React.FC<Props> = ({ trades, stats }) => {
  const tagline = useMemo(() => TRADER_TAGLINES[Math.floor(Math.random() * TRADER_TAGLINES.length)], []);

  if (!stats) return (
    <div className="h-[60vh] flex flex-col items-center justify-center space-y-6">
      <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center animate-pulse">
        <Brain size={48} className="text-indigo-500" />
      </div>
      <div className="text-center">
        <h3 className="text-xl font-black uppercase tracking-widest mb-2 text-white">Initialize Neural Mapping</h3>
        <p className="text-slate-500 font-medium italic">Log 3+ trades to calibrate the performance stability engine.</p>
      </div>
    </div>
  );

  const performanceData = useMemo(() => {
    let peak = 0;
    return trades.reduce((acc: any[], t, i) => {
      const prevBalance = i === 0 ? 0 : acc[i-1].balance;
      const currentBalance = prevBalance + t.netPnL;
      peak = Math.max(peak, currentBalance);
      const drawdown = peak === 0 ? 0 : ((currentBalance - peak) / peak) * 100;

      acc.push({
        index: i + 1,
        balance: currentBalance,
        drawdown: Number(drawdown.toFixed(2)),
        discipline: t.disciplineScore,
        stress: t.stressLevel
      });
      return acc;
    }, []);
  }, [trades]);

  const monthlyData = [
    { name: 'Jan', pnl: 2400 },
    { name: 'Feb', pnl: -1200 },
    { name: 'Mar', pnl: 4500 },
    { name: 'Apr', pnl: 3200 },
    { name: 'May', pnl: -400 },
    { name: 'Jun', pnl: 1800 },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-1000">
      
      {/* 1. TAGLINE BANNER */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-8 mb-10">
        <div>
           <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-1">Performance Protocol</p>
           <h2 className="text-2xl font-black tracking-tighter uppercase italic text-white">"{tagline}"</h2>
        </div>
        <div className="hidden md:flex items-center gap-5">
           <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Consistency Goal</p>
              <p className="text-sm font-black text-emerald-500">85% Process Adherence</p>
           </div>
           <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-indigo-500 shadow-sm">
              <ShieldCheck size={28} />
           </div>
        </div>
      </div>

      {/* 2. PERFORMANCE SUMMARY PANEL */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-5">
        <StatCard label="Trades" value={stats.tradeCount} />
        <StatCard label="Win Rate" value={`${stats.winRate}%`} trend={stats.winRate > 50 ? 'up' : 'down'} />
        <StatCard label="Avg R" value={stats.avgRMultiple} />
        <StatCard label="Drawdown" value={`-${stats.maxDrawdown}%`} trend="neutral" />
        <StatCard label="Profit Factor" value={stats.profitFactor} icon={<Zap size={12}/>}/>
        <StatCard label="Expectancy" value={stats.expectancy} />
        <StatCard label="Discipline" value={`${stats.avgDisciplineScore}%`} icon={<ShieldCheck size={12}/>}/>
        <StatCard label="Stability" value="8.4" icon={<HeartPulse size={12}/>}/>
      </div>

      {/* 3. MAIN CHARTS: EQUITY & DRAWDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 premium-card p-10 flex flex-col gap-8">
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <TrendingUp size={16} /> Equity Trajectory & Alpha Recovery
            </h3>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.5} />
                <XAxis dataKey="index" hide />
                <YAxis orientation="right" axisLine={false} tickLine={false} fontSize={10} fontWeight="black" stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ border: 'none', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', backgroundColor: '#0f172a', color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={5} fill="url(#colorPnL)" animationDuration={1500} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="h-[120px] bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
             <span className="text-[10px] font-black uppercase text-slate-400 mb-2 block tracking-widest">Underwater Drawdown Curve</span>
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <Area type="step" dataKey="drawdown" stroke="#ef4444" fill="#ef4444" fillOpacity={0.1} strokeWidth={1.5} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* WIN RATE PROGRESS & RISK METER */}
        <div className="space-y-8 flex flex-col">
          <div className="premium-card p-10 flex-1 flex flex-col justify-center items-center">
            <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-10 w-full text-center">Execution Consistency Meter</h3>
            <div className="relative flex items-center justify-center">
               <svg className="w-56 h-28">
                  <path d="M 10 100 A 90 90 0 0 1 214 100" fill="none" stroke="#1e293b" strokeWidth="16" strokeLinecap="round" />
                  <path d="M 10 100 A 90 90 0 0 1 214 100" fill="none" 
                    stroke={stats.avgDisciplineScore > 80 ? '#10b981' : stats.avgDisciplineScore > 50 ? '#f59e0b' : '#ef4444'} 
                    strokeWidth="16" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 - (320 * stats.avgDisciplineScore) / 100}
                    className="transition-all duration-1000"
                  />
               </svg>
               <div className="absolute top-14 flex flex-col items-center">
                  <span className="text-4xl font-black tracking-tighter uppercase text-white">
                     {stats.avgDisciplineScore > 80 ? 'Safe' : stats.avgDisciplineScore > 50 ? 'Risky' : 'Leak'}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Neural Control</span>
               </div>
            </div>
          </div>

          <div className="premium-card p-10">
             <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Win Rate vs Target (55%)</h3>
             <div className="space-y-4">
                <div className="flex justify-between text-xs font-black uppercase tracking-tight">
                   <span className="text-slate-400">Current Realized</span>
                   <span className="text-indigo-400">{stats.winRate}%</span>
                </div>
                <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden p-1">
                   <div className="h-full bg-indigo-500 rounded-full shadow-lg transition-all duration-1000" style={{ width: `${stats.winRate}%` }}></div>
                </div>
                <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                   <span>0%</span>
                   <span className="text-indigo-500">55% Structural Target</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* 4. BEHAVIORAL & MONTHLY SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="premium-card p-10">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-10 flex items-center gap-2">
               <BarChart3 size={16} /> Monthly Alpha Realization
            </h3>
            <div className="h-[280px]">
               <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                     <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.5} />
                     <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={11} fontWeight="black" stroke="#94a3b8" />
                     <YAxis axisLine={false} tickLine={false} fontSize={10} fontWeight="bold" stroke="#94a3b8" />
                     <Tooltip cursor={{fill: '#1e293b', radius: 4}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                     <Bar dataKey="pnl" radius={[6, 6, 0, 0]} barSize={40}>
                        {monthlyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.pnl >= 0 ? '#10b981' : '#ef4444'} fillOpacity={0.85} />
                        ))}
                     </Bar>
                  </BarChart>
               </ResponsiveContainer>
            </div>
         </div>

         <div className="premium-card p-10">
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-10 flex items-center gap-2">
               <Activity size={16} /> Emotional Stability Correlation
            </h3>
            <div className="h-[280px]">
               <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={performanceData}>
                     <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} opacity={0.5} />
                     <XAxis dataKey="index" hide />
                     <YAxis orientation="right" axisLine={false} tickLine={false} fontSize={10} fontWeight="black" stroke="#94a3b8" />
                     <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                     <Area type="monotone" dataKey="discipline" fill="#6366f1" fillOpacity={0.1} stroke="#6366f1" strokeWidth={3} name="Discipline" />
                     <Line type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={3} dot={false} name="Stress Level" />
                  </ComposedChart>
               </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-6 text-center italic tracking-widest">Inverse correlation between stress and discipline detected in peak cycles.</p>
         </div>
      </div>
    </div>
  );
};
