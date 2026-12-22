import React, { useState } from 'react';
import { analyzeWhatIf } from '../services/api';

export default function WhatIfPanel({ initialMetadata, onReclassified }) {
  const [formData, setFormData] = useState(initialMetadata || {
    duration: 120000,
    packet_count: 7200,
    avg_packet_size: 1420,
    packet_size_std: 185,
    bytes_sent: 350000,
    bytes_received: 18500000,
    avg_inter_packet_time: 16.6,
    inter_packet_time_std: 4.8,
    protocol: "TCP"
  });

  const [loading, setLoading] = useState(false);
  const [whatIfResult, setWhatIfResult] = useState(null);

  const handleChange = (field, val) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleRunWhatIf = async () => {
    setLoading(true);
    try {
      const res = await analyzeWhatIf(initialMetadata || formData, formData);
      setWhatIfResult(res);
      if (onReclassified) onReclassified(res);
    } catch (err) {
      alert("What-If reclassification error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>🧪 What-If Reclassification Lab</span>
          </h3>
          <p className="text-xs text-slate-400">Modify flow metadata values with sliders/inputs and immediately reclassify</p>
        </div>
        <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-1 rounded">
          Payload Bytes Opened: 0
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="text-slate-300 font-semibold mb-1 block">Average Packet Size ({formData.avg_packet_size} Bytes)</label>
          <input
            type="range"
            min="60"
            max="1500"
            step="10"
            value={formData.avg_packet_size}
            onChange={e => handleChange('avg_packet_size', parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-semibold mb-1 block">Average Inter-Packet Time ({formData.avg_inter_packet_time} ms)</label>
          <input
            type="range"
            min="1"
            max="300"
            step="1"
            value={formData.avg_inter_packet_time}
            onChange={e => handleChange('avg_inter_packet_time', parseFloat(e.target.value))}
            className="w-full accent-cyan-500"
          />
        </div>

        <div>
          <label className="text-slate-300 font-semibold mb-1 block">Bytes Received ({formData.bytes_received.toLocaleString()} Bytes)</label>
          <input
            type="number"
            value={formData.bytes_received}
            onChange={e => handleChange('bytes_received', parseInt(e.target.value) || 0)}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-white"
          />
        </div>

        <div>
          <label className="text-slate-300 font-semibold mb-1 block">Bytes Sent ({formData.bytes_sent.toLocaleString()} Bytes)</label>
          <input
            type="number"
            value={formData.bytes_sent}
            onChange={e => handleChange('bytes_sent', parseInt(e.target.value) || 0)}
            className="w-full bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-white"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleRunWhatIf}
          disabled={loading}
          className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-lg transition-all"
        >
          {loading ? "Reclassifying..." : "⚡ Reclassify What-If Flow"}
        </button>
      </div>

      {whatIfResult && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-white">Before vs After Comparison</span>
            <span className={whatIfResult.class_changed ? "text-amber-400 font-bold" : "text-emerald-400"}>
              {whatIfResult.class_changed ? "⚠️ Class Shifted!" : "Class Unchanged"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-900 p-3 rounded border border-slate-800">
              <span className="text-slate-500 uppercase text-[10px]">Original Class</span>
              <div className="text-sm font-bold text-slate-300">{whatIfResult.original_prediction.predicted_class}</div>
              <div className="text-slate-400 font-mono mt-1">Confidence: {whatIfResult.original_prediction.confidence_percentage}%</div>
            </div>

            <div className="bg-slate-900 p-3 rounded border border-cyan-500/40">
              <span className="text-cyan-400 uppercase text-[10px]">New Reclassified Class</span>
              <div className="text-sm font-bold text-cyan-400">{whatIfResult.modified_prediction.predicted_class}</div>
              <div className="text-cyan-300 font-mono mt-1">Confidence: {whatIfResult.modified_prediction.confidence_percentage}%</div>
            </div>
          </div>

          <p className="text-xs text-slate-300 bg-slate-900 p-3 rounded border border-slate-800">
            {whatIfResult.change_explanation}
          </p>
        </div>
      )}
    </div>
  );
}
