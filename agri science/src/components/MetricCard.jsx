import React from 'react';

export default function MetricCard({ title, value, subtitle, icon, highlightColor = "cyan" }) {
  const colors = {
    cyan: "border-cyan-500/30 text-cyan-400 bg-cyan-500/5",
    emerald: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5",
    indigo: "border-indigo-500/30 text-indigo-400 bg-indigo-500/5",
    amber: "border-amber-500/30 text-amber-400 bg-amber-500/5",
  };

  return (
    <div className={`p-5 rounded-xl border backdrop-blur-md transition-all hover:border-slate-600 ${colors[highlightColor] || colors.cyan}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">{title}</span>
        {icon && <span className="text-xl">{icon}</span>}
      </div>
      <div className="text-3xl font-extrabold tracking-tight text-white mb-1">{value}</div>
      {subtitle && <div className="text-xs text-slate-400">{subtitle}</div>}
    </div>
  );
}
