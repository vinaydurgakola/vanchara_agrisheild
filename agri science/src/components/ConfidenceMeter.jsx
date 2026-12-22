import React from 'react';

export default function ConfidenceMeter({ confidence, rawConfidence }) {
  const pct = Math.round(confidence * 100);
  let color = "from-emerald-500 to-teal-400";
  if (pct < 70) color = "from-amber-500 to-orange-400";
  if (pct < 50) color = "from-rose-500 to-red-400";

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold text-slate-400 uppercase">Calibrated Confidence</span>
        <span className="text-2xl font-black text-white">{pct}%</span>
      </div>
      <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden mb-2">
        <div 
          className={`h-full bg-gradient-to-r ${color} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {rawConfidence !== undefined && (
        <div className="text-[11px] text-slate-400 flex justify-between">
          <span>Raw Probability: {(rawConfidence * 100).toFixed(1)}%</span>
          <span>Threshold: 70%</span>
        </div>
      )}
    </div>
  );
}
