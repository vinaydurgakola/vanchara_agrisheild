import React from 'react';
import ConfidenceMeter from './ConfidenceMeter';
import ProbabilityBars from './ProbabilityBars';

export default function PredictionCard({ result }) {
  if (!result) return null;

  const isReview = result.review_status === "Needs Review";

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Flow ID</span>
          <h3 className="text-lg font-bold text-white font-mono">{result.flow_id}</h3>
        </div>
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
            isReview ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
          }`}>
            {result.review_status}
          </span>
          <span className="text-xs text-slate-400 font-mono">Latency: {result.latency_ms} ms</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <span className="text-xs text-slate-400 font-medium">Predicted Traffic Category</span>
          <div className="text-3xl font-black text-cyan-400 mt-1">{result.predicted_class}</div>
          <p className="text-xs text-slate-400 mt-2">Classified using Random Forest metadata-only model</p>
        </div>

        <div>
          <ConfidenceMeter confidence={result.confidence} rawConfidence={result.raw_confidence} />
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">Class Probability Distribution</h4>
        <ProbabilityBars probabilities={result.class_probabilities} predictedClass={result.predicted_class} />
      </div>

      <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2 flex items-center gap-2">
          <span>🔍 Why This Result? (Feature Evidence Signals)</span>
        </h4>
        <ul className="space-y-2 text-xs text-slate-300">
          {result.top_signals && result.top_signals.map((sig, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-cyan-500 mt-0.5">•</span>
              <span>{sig}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
