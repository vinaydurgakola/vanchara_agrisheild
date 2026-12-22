import React from 'react';

export default function FeatureTable({ features }) {
  if (!features) return null;

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Engineered Metadata Features</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono">
        {Object.entries(features).map(([key, val]) => (
          <div key={key} className="bg-slate-900 p-2 rounded border border-slate-800 flex justify-between">
            <span className="text-slate-400">{key}:</span>
            <span className="text-cyan-300 font-bold">{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
