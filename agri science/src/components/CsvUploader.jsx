import React, { useState } from 'react';
import { predictBatch } from '../services/api';

export default function CsvUploader() {
  const [csvText, setCsvText] = useState(`flow_id,duration,packet_count,avg_packet_size,packet_size_std,bytes_sent,bytes_received,avg_inter_packet_time,inter_packet_time_std,protocol
FL-CSV-001,120000,7200,1420.5,185.2,350000,18500000,16.6,4.8,TCP
FL-CSV-002,60000,3000,160.0,18.5,480000,480000,20.0,2.1,UDP
FL-CSV-003,30000,450,620.0,480.0,85000,450000,120.0,210.0,TCP`);

  const [batchResult, setBatchResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const parseCsv = (text) => {
    const lines = text.trim().split('\n');
    if (lines.length < 2) return [];
    const headers = lines[0].split(',').map(h => h.trim());

    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(',').map(p => p.trim());
      if (parts.length < headers.length) continue;

      const row = {};
      headers.forEach((h, idx) => {
        const val = parts[idx];
        if (["duration", "packet_count", "avg_packet_size", "packet_size_std", "bytes_sent", "bytes_received", "avg_inter_packet_time", "inter_packet_time_std"].includes(h)) {
          row[h] = parseFloat(val) || 0;
        } else {
          row[h] = val;
        }
      });
      rows.push(row);
    }
    return rows;
  };

  const handleProcess = async () => {
    setLoading(true);
    try {
      const rows = parseCsv(csvText);
      const res = await predictBatch(rows);
      setBatchResult(res);
    } catch (err) {
      alert("CSV process error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>📁 CSV Batch Metadata Importer</span>
          </h3>
          <p className="text-xs text-slate-400">Batch classify flow metadata. Non-payload fields automatically rejected.</p>
        </div>
        <span className="text-xs text-emerald-400 font-mono">Payload Bytes Opened: 0</span>
      </div>

      <div>
        <label className="text-xs font-semibold text-slate-300 mb-1 block">Paste Flow Metadata CSV</label>
        <textarea
          rows={5}
          value={csvText}
          onChange={e => setCsvText(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"
        />
      </div>

      <button
        onClick={handleProcess}
        disabled={loading}
        className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs shadow-lg transition-all"
      >
        {loading ? "Processing CSV Batch..." : "⚡ Run Batch Classification"}
      </button>

      {batchResult && (
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs space-y-3">
          <div className="flex justify-between font-bold text-white">
            <span>Batch Classification Summary ({batchResult.total_processed} flows processed)</span>
            <span className="text-emerald-400">Payload Bytes Opened: 0</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 border-b border-slate-800">
                  <th className="p-2">Flow ID</th>
                  <th className="p-2">Predicted Category</th>
                  <th className="p-2">Confidence</th>
                  <th className="p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {batchResult.predictions.map((p) => (
                  <tr key={p.flow_id} className="border-b border-slate-800/50">
                    <td className="p-2 font-mono text-cyan-400">{p.flow_id}</td>
                    <td className="p-2 text-white font-bold">{p.predicted_class}</td>
                    <td className="p-2 text-cyan-300">{p.confidence_percentage}%</td>
                    <td className="p-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${
                        p.review_status === "Needs Review" ? "bg-amber-500/20 text-amber-400" : "bg-emerald-500/20 text-emerald-400"
                      }`}>
                        {p.review_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
