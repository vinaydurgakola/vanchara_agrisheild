import React, { useState } from 'react';
import { predictFlow } from '../services/api';
import PredictionCard from '../components/PredictionCard';
import FlowTimeline from '../components/FlowTimeline';

export default function ClassifyFlow() {
  const [formData, setFormData] = useState({
    duration: 120000,
    packet_count: 7200,
    avg_packet_size: 1420.5,
    packet_size_std: 185.2,
    bytes_sent: 350000,
    bytes_received: 18500000,
    avg_inter_packet_time: 16.6,
    inter_packet_time_std: 4.8,
    protocol: "TCP"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await predictFlow(formData);
      setResult(res);
    } catch (err) {
      alert("Classification failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Classify Encrypted Flow</h2>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-3 text-xs">
          <h3 className="font-bold text-white mb-2">Metadata Input Form</h3>
          <div>
            <label className="text-slate-300">Duration (ms)</label>
            <input type="number" value={formData.duration} onChange={e=>setFormData({...formData, duration: parseFloat(e.target.value)})} className="w-full bg-slate-950 p-2 rounded border border-slate-800 text-white" />
          </div>
          <div>
            <label className="text-slate-300">Packet Count</label>
            <input type="number" value={formData.packet_count} onChange={e=>setFormData({...formData, packet_count: parseInt(e.target.value)})} className="w-full bg-slate-950 p-2 rounded border border-slate-800 text-white" />
          </div>
          <div>
            <label className="text-slate-300">Avg Packet Size (Bytes)</label>
            <input type="number" step="0.1" value={formData.avg_packet_size} onChange={e=>setFormData({...formData, avg_packet_size: parseFloat(e.target.value)})} className="w-full bg-slate-950 p-2 rounded border border-slate-800 text-white" />
          </div>
          <div>
            <label className="text-slate-300">Protocol</label>
            <select value={formData.protocol} onChange={e=>setFormData({...formData, protocol: e.target.value})} className="w-full bg-slate-950 p-2 rounded border border-slate-800 text-white">
              <option value="TCP">TCP</option>
              <option value="UDP">UDP</option>
            </select>
          </div>
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-400 font-bold text-slate-950 rounded-xl">
            {loading ? "Processing..." : "Classify Flow"}
          </button>
        </form>

        <div className="lg:col-span-7 space-y-6">
          {result && <PredictionCard result={result} />}
          {result && <FlowTimeline flowData={formData} />}
        </div>
      </div>
    </div>
  );
}
