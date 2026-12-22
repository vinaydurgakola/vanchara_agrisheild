import React from 'react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const links = [
    { id: 'overview', name: 'Overview / Home' },
    { id: 'classify', name: 'Classify Flow' },
    { id: 'explorer', name: 'Flow Explorer' },
    { id: 'whatif', name: 'What-If Lab' },
    { id: 'evaluation', name: 'Evaluation' },
    { id: 'review', name: 'Review Queue' },
    { id: 'privacy', name: 'Privacy' },
    { id: 'guided-demo', name: 'Guided Demo' },
    { id: 'about', name: 'About / References' }
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 p-4 space-y-2 hidden lg:block">
      <div className="text-xs font-bold uppercase text-slate-500 tracking-wider mb-4">Navigation</div>
      {links.map((link) => (
        <button
          key={link.id}
          onClick={() => setActiveTab(link.id)}
          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === link.id
              ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          {link.name}
        </button>
      ))}
    </aside>
  );
}
