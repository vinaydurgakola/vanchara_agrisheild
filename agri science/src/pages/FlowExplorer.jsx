import React from 'react';
import CsvUploader from '../components/CsvUploader';

export default function FlowExplorer() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Flow Explorer</h2>
      <CsvUploader />
    </div>
  );
}
