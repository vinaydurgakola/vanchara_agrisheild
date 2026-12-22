import React, { useState } from 'react';

export default function FlowTimeline({ flowData }) {
  const [selectedPoint, setSelectedPoint] = useState(null);

  if (!flowData) return null;

  const duration = flowData.duration || 60000;
  const pps = flowData.packets_per_second || 50;
  const avgSize = flowData.avg_packet_size || 1000;

  // Generate synthetic metadata timeline points (timing + size + direction)
  const points = [];
  const totalPoints = 30;
  for (let i = 0; i < totalPoints; i++) {
    const timeSec = (duration / 1000 / totalPoints) * i;
    const isSent = Math.random() < (flowData.upload_download_ratio || 0.1);
    const size = Math.round(avgSize * (0.8 + Math.random() * 0.4));
    points.push({
      id: i,
      time: timeSec.toFixed(1),
      direction: isSent ? "Upload (Sent)" : "Download (Received)",
      size: size,
      protocol: flowData.protocol || "TCP"
    });
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
      <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>⏱️ Flow Fingerprint Timeline</span>
            <span className="text-xs font-normal text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Metadata Only</span>
          </h3>
          <p className="text-xs text-slate-400">Packet timing, size, and direction timeline without payload inspection</p>
        </div>
        <div className="text-xs text-slate-400 font-mono">
          Avg Size: {avgSize}B | Rate: {pps} pps
        </div>
      </div>

      {/* Visual Timeline Bar */}
      <div className="relative h-28 bg-slate-950 rounded-xl border border-slate-800 p-4 flex items-center gap-1 overflow-x-auto">
        {points.map((pt) => {
          const heightPct = Math.min(100, Math.max(15, (pt.size / 1500) * 100));
          const isUp = pt.direction.includes("Upload");
          return (
            <div
              key={pt.id}
              onClick={() => setSelectedPoint(pt)}
              className="flex-1 min-w-[12px] h-full flex flex-col justify-center items-center cursor-pointer group relative"
            >
              <div
                className={`w-full rounded-t transition-all group-hover:bg-cyan-300 ${
                  isUp ? "bg-amber-400" : "bg-cyan-500"
                }`}
                style={{ height: `${heightPct}%` }}
              />
              <div className="hidden group-hover:block absolute bottom-full mb-2 bg-slate-800 text-white text-[10px] p-2 rounded shadow-lg whitespace-nowrap z-20 border border-slate-700">
                <div>Time: {pt.time}s</div>
                <div>Size: {pt.size} Bytes</div>
                <div>Direction: {pt.direction}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400 mt-3">
        <div className="flex gap-4">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-cyan-500 rounded-xs inline-block"></span> Download Packet</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-amber-400 rounded-xs inline-block"></span> Upload Packet</span>
        </div>
        <div>Click any packet bar to inspect metadata signals</div>
      </div>

      {selectedPoint && (
        <div className="mt-4 bg-slate-950 border border-cyan-500/30 rounded-xl p-3 text-xs flex justify-between items-center text-cyan-300">
          <span>Selected Packet #{selectedPoint.id + 1} — Time: {selectedPoint.time}s | Size: {selectedPoint.size} Bytes | Direction: {selectedPoint.direction} | Protocol: {selectedPoint.protocol}</span>
          <button onClick={() => setSelectedPoint(null)} className="text-slate-400 hover:text-white">✕</button>
        </div>
      )}
    </div>
  );
}
