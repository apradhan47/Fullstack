import React from 'react';

const toneStyles = {
  primary:
    'from-sky-500/90 via-sky-400/80 to-sky-500/40 border-sky-400/70 text-sky-50 shadow-soft',
  amber:
    'from-amber-500/90 via-amber-400/80 to-amber-500/40 border-amber-400/70 text-amber-50 shadow-soft',
  indigo:
    'from-indigo-500/90 via-indigo-400/80 to-indigo-500/40 border-indigo-400/70 text-indigo-50 shadow-soft',
};

const StatsCard = ({ label, value, subLabel, tone = 'primary' }) => {
  const gradient = toneStyles[tone] || toneStyles.primary;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-950/90 border border-slate-800/80 p-3 sm:p-4">
      <div
        className={`absolute inset-[-1px] opacity-50 blur-3xl bg-gradient-to-br ${gradient}`}
      />
      <div className="relative flex flex-col gap-1">
        <p className="text-[11px] text-slate-400">{label}</p>
        <p className="text-xl sm:text-2xl font-semibold text-slate-50 tracking-tight">
          {value}
        </p>
        <p className="text-[10px] text-slate-500">{subLabel}</p>
      </div>
    </div>
  );
};

export default StatsCard;
