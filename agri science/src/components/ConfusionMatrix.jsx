import React from 'react';

export default function ConfusionMatrix({ matrix, classes }) {
  if (!matrix || !classes) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <h3 className="text-base font-bold text-white mb-2">📊 Confusion Matrix Heatmap</h3>
      <p className="text-xs text-slate-400 mb-4">Actual vs Predicted classification breakdown on evaluation test set</p>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr>
              <th className="p-2 text-left text-slate-500 font-normal">Actual \ Predicted</th>
              {classes.map((cls) => (
                <th key={cls} className="p-2 font-semibold text-slate-300 rotate-0 border-b border-slate-800">
                  {cls.split(' ')[0]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rIdx) => (
              <tr key={rIdx} className="border-b border-slate-800/50">
                <td className="p-2 text-left font-semibold text-slate-300 bg-slate-950/40">
                  {classes[rIdx]}
                </td>
                {row.map((val, cIdx) => {
                  const isDiag = rIdx === cIdx;
                  let bg = "bg-slate-950/50 text-slate-500";
                  if (val > 0 && isDiag) bg = "bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30";
                  if (val > 0 && !isDiag) bg = "bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30";
                  return (
                    <td key={cIdx} className={`p-3 rounded ${bg} transition-all`}>
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex justify-between items-center text-[11px] text-slate-400 mt-4">
        <span className="flex items-center gap-2"><span className="w-3 h-3 bg-cyan-500/30 border border-cyan-500/50 rounded inline-block"></span> Correct Predictions (Diagonal)</span>
        <span className="flex items-center gap-2"><span className="w-3 h-3 bg-rose-500/30 border border-rose-500/50 rounded inline-block"></span> Misclassifications</span>
      </div>
    </div>
  );
}
