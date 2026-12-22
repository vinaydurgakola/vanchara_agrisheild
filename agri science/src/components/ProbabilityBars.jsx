import React from 'react';

export default function ProbabilityBars({ probabilities, predictedClass }) {
  if (!probabilities) return null;

  const entries = Object.entries(probabilities).sort((a, b) => b[1] - a[1]);

  return (
    <div className="space-y-2.5">
      {entries.map(([cls, prob]) => {
        const pct = (prob * 100).toFixed(1);
        const isTop = cls === predictedClass;
        return (
          <div key={cls} className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
              <span className={isTop ? "text-cyan-400 font-bold" : "text-slate-400"}>
                {cls} {isTop && "✓"}
              </span>
              <span className={isTop ? "text-cyan-400 font-bold" : "text-slate-400 font-mono"}>
                {pct}%
              </span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${isTop ? "bg-cyan-400" : "bg-slate-600"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
