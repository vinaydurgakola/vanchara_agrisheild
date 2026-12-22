import React from 'react';

export default function About() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Team & References</h2>
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl text-xs space-y-4">
        <h3 className="font-bold text-cyan-400">TEAM TITANS (WEB-053)</h3>
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-800">
              <th className="p-2">Role</th>
              <th className="p-2">Name</th>
              <th className="p-2">Registration No.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            <tr><td className="p-2 font-bold text-cyan-400">Team Lead</td><td className="p-2 text-white">SHREEKANTHACHARI R S</td><td className="p-2 font-mono">99240040171</td></tr>
            <tr><td className="p-2 text-slate-400">Member</td><td className="p-2 text-white">TIRUMALA RAM PRASAD</td><td className="p-2 font-mono">99240040258</td></tr>
            <tr><td className="p-2 text-slate-400">Member</td><td className="p-2 text-white">KOLA VINAY DURGA</td><td className="p-2 font-mono">99240040260</td></tr>
            <tr><td className="p-2 text-slate-400">Member</td><td className="p-2 text-white">PUTTABOINA VENKATA RAMANA</td><td className="p-2 font-mono">99240040153</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
