import React from 'react';

export default function EvaluationCharts({ perClassMetrics }) {
  if (!perClassMetrics) return null;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <h3 className="text-base font-bold text-white">📈 Per-Class Precision / Recall / F1 Breakdown</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-800">
              <th className="p-3">Class</th>
              <th className="p-3">Precision</th>
              <th className="p-3">Recall</th>
              <th className="p-3">F1 Score</th>
              <th className="p-3">Test Support</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {perClassMetrics.map((row) => (
              <tr key={row.class} className="hover:bg-slate-800/40">
                <td className="p-3 font-bold text-white">{row.class}</td>
                <td className="p-3 font-mono text-cyan-400">{(row.precision * 100).toFixed(1)}%</td>
                <td className="p-3 font-mono text-teal-400">{(row.recall * 100).toFixed(1)}%</td>
                <td className="p-3 font-mono text-emerald-400 font-bold">{(row.f1 * 100).toFixed(1)}%</td>
                <td className="p-3 font-mono text-slate-400">{row.support}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
