import React from 'react';

export default function Privacy() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Privacy Principles</h2>
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-xs space-y-3">
        <h3 className="text-emerald-400 font-bold text-sm">🔒 Payload Bytes Opened: 0</h3>
        <p className="text-slate-300">CipherScope strictly uses flow-level statistical metadata. No payload content, plaintext, or application messages are ever accessed, stored, or decrypted.</p>
      </div>
    </div>
  );
}
