
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, subValue, trend, icon }) => {
  return (
    <div className="premium-card p-5 flex flex-col justify-center items-center text-center group border-transparent hover:border-indigo-500/50 transition-all bg-slate-950">
      <span className="text-slate-500 text-[9px] font-black uppercase tracking-[0.2em] mb-3 leading-none block">{label}</span>
      <div className="flex items-center gap-1.5">
        <span className="text-xl font-black tracking-tighter text-white uppercase mono leading-none">{value}</span>
        {trend && trend !== 'neutral' && (
           <span className={`text-[11px] font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
              {trend === 'up' ? '↑' : '↓'}
           </span>
        )}
      </div>
      {icon && (
        <div className="mt-3 p-2 bg-slate-900 rounded-xl text-slate-500 group-hover:text-indigo-400 group-hover:bg-indigo-500/10 transition-all">
          {icon}
        </div>
      )}
    </div>
  );
};
