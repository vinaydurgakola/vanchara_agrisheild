import React from 'react';
import MetricCard from '../components/MetricCard';

export default function Overview({ onNavigate }) {
  return (
    <div className="space-y-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-3xl font-black text-white mb-2">Classify Encrypted Traffic Without Decrypting It.</h1>
        <p className="text-slate-300 text-sm max-w-2xl mb-6">
          CipherScope uses metadata-only traffic features and a scikit-learn Random Forest model to identify encrypted network traffic categories with confidence and signal explanations.
        </p>
        <div className="flex gap-4">
          <button onClick={() => onNavigate('classify')} className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs">
            ⚡ Classify a Flow
          </button>
          <button onClick={() => onNavigate('guided-demo')} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs border border-slate-700">
            🎬 Start Guided Demo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard title="Payload Bytes Opened" value="0" subtitle="100% Privacy Preserved" highlightColor="emerald" />
        <MetricCard title="Demo Traffic Types" value="6" subtitle="Video, Voice, Web, FTP, Game, Other" highlightColor="cyan" />
        <MetricCard title="Methods Compared" value="3" subtitle="Random Forest vs DT vs NB" highlightColor="indigo" />
        <MetricCard title="Working Flow" value="1" subtitle=" Scikit-Learn Model Active" highlightColor="amber" />
      </div>
    </div>
  );
}
