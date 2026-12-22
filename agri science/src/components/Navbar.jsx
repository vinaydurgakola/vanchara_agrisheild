import React from 'react';
import PrivacyBadge from './PrivacyBadge';

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'classify', label: 'Classify Flow', icon: '⚡' },
    { id: 'explorer', label: 'Flow Explorer', icon: '⏱️' },
    { id: 'whatif', label: 'What-If Lab', icon: '🧪' },
    { id: 'evaluation', label: 'Evaluation', icon: '📈' },
    { id: 'review', label: 'Review Queue', icon: '🚩' },
    { id: 'privacy', label: 'Privacy', icon: '🔒' },
    { id: 'guided-demo', label: 'Guided Demo', icon: '🎬' },
    { id: 'about', label: 'Team & About', icon: '👥' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('overview')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950">
            🛡️
          </div>
          <div>
            <h1 className="text-base font-black text-white leading-none">CipherScope</h1>
            <p className="text-[10px] text-slate-400 mt-0.5">Encrypted Traffic Classification Engine</p>
          </div>
        </div>

        <PrivacyBadge />

        <div className="text-xs text-slate-400 font-mono hidden md:block">
          WEBX 2026 | TEAM TITANS
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 border-t border-slate-800/80 flex gap-1 text-xs overflow-x-auto py-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-slate-900 text-cyan-400 font-bold border border-slate-800'
                : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>
    </header>
  );
}
