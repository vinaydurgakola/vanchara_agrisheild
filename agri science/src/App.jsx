import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import ClassifyFlow from './pages/ClassifyFlow';
import FlowExplorer from './pages/FlowExplorer';
import WhatIfLab from './pages/WhatIfLab';
import Evaluation from './pages/Evaluation';
import ReviewQueue from './pages/ReviewQueue';
import Privacy from './pages/Privacy';
import GuidedDemo from './pages/GuidedDemo';
import About from './pages/About';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return <Overview onNavigate={setActiveTab} />;
      case 'classify': return <ClassifyFlow />;
      case 'explorer': return <FlowExplorer />;
      case 'whatif': return <WhatIfLab />;
      case 'evaluation': return <Evaluation />;
      case 'review': return <ReviewQueue />;
      case 'privacy': return <Privacy />;
      case 'guided-demo': return <GuidedDemo />;
      case 'about': return <About />;
      default: return <Overview onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
