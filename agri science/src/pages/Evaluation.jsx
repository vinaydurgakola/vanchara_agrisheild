import React, { useEffect, useState } from 'react';
import { fetchEvaluation } from '../services/api';
import ConfusionMatrix from '../components/ConfusionMatrix';
import EvaluationCharts from '../components/EvaluationCharts';

export default function Evaluation() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchEvaluation().then(setData).catch(console.error);
  }, []);

  if (!data) return <div className="text-slate-400">Loading evaluation metrics...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Model Evaluation</h2>
      <ConfusionMatrix matrix={data.confusion_matrix} classes={data.classes} />
      <EvaluationCharts perClassMetrics={data.per_class_metrics} />
    </div>
  );
}
