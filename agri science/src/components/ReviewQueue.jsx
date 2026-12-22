import React, { useState } from 'react';

export default function ReviewQueue({ queueItems, onInspect }) {
  const [items, setItems] = useState(queueItems || [
    {
      flow_id: "FL-UNC-1049",
      predicted_class: "Web Browsing",
      confidence: 0.584,
      key_signals: "High inter-packet variance with border audio-like packet size",
      timestamp: "2026-10-03 19:14:00",
      status: "Needs Review"
    },
    {
      flow_id: "FL-UNC-2088",
      predicted_class: "Video Streaming",
      confidence: 0.621,
      key_signals: "Asymmetric ratio but bursty gap > 300ms",
      timestamp: "2026-10-03 19:10:12",
      status: "Needs Review"
    }
  ]);

  const handleMarkReviewed = (id) => {
    setItems(prev => prev.map(item => item.flow_id === id ? { ...item, status: "Reviewed" } : item));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>🚩 Low-Confidence Review Queue</span>
            <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded border border-amber-500/30">
              {items.filter(i => i.status === "Needs Review").length} Pending
            </span>
          </h3>
          <p className="text-xs text-slate-400">Automatically collected flows below confidence threshold for analyst verification</p>
        </div>
        <span className="text-[11px] text-slate-500 italic">Review aid only — Not a definitive security verdict</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-800">
              <th className="p-3">Flow ID</th>
              <th className="p-3">Predicted Class</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Key Signals</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {items.map((item) => (
              <tr key={item.flow_id} className="hover:bg-slate-800/30">
                <td className="p-3 font-mono text-cyan-400 font-bold">{item.flow_id}</td>
                <td className="p-3 text-white">{item.predicted_class}</td>
                <td className="p-3 text-amber-400 font-bold font-mono">{(item.confidence * 100).toFixed(1)}%</td>
                <td className="p-3 text-slate-400 max-w-xs truncate">{item.key_signals}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    item.status === "Needs Review" ? "bg-amber-500/20 text-amber-400 border border-amber-500/40" : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="p-3 text-right space-x-2">
                  <button
                    onClick={() => onInspect && onInspect(item)}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px]"
                  >
                    Inspect
                  </button>
                  {item.status === "Needs Review" && (
                    <button
                      onClick={() => handleMarkReviewed(item.flow_id)}
                      className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded text-[11px] border border-emerald-500/30"
                    >
                      Mark Reviewed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
