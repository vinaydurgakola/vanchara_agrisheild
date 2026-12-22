import React, { useState } from 'react';
import { DEMO_FLOWS } from '../data/demoFlows';
import { predictFlow, analyzeWhatIf } from '../services/api';
import PredictionCard from './PredictionCard';

export default function DemoStepper() {
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [whatIfResult, setWhatIfResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const sampleVideo = DEMO_FLOWS.find(f => f.category === "Video Streaming").data;

  const steps = [
    { title: "Privacy Statement", desc: "Verify CipherScope zero payload policy." },
    { title: "Load Sample Flow", desc: "Load 2-minute heavy download video streaming flow." },
    { title: "Feature Extraction", desc: "Derive metadata features (PPS, Up/Down Ratio)." },
    { title: "Classify Flow", desc: "Run Random Forest Classifier model." },
    { title: "Confidence & Evidence", desc: "Inspect calibrated confidence and why-this-result signals." },
    { title: "What-If Modification", desc: "Alter metadata value (reduce packet size to 150B)." },
    { title: "Reclassify & Compare", desc: "Observe class shift/confidence drop & Needs Review status." }
  ];

  const handleNextStep = async () => {
    if (currentStep === 1 || currentStep === 2) {
      setLoading(true);
      const res = await predictFlow(sampleVideo);
      setResult(res);
      setLoading(false);
    }

    if (currentStep === 5) {
      setLoading(true);
      const modifiedSample = { ...sampleVideo, avg_packet_size: 150, avg_inter_packet_time: 120 };
      const whatIf = await analyzeWhatIf(sampleVideo, modifiedSample);
      setWhatIfResult(whatIf);
      setLoading(false);
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>🎬 Judge Guided Demo Stepper</span>
            <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded border border-cyan-500/30">Step {currentStep + 1} of {steps.length}</span>
          </h3>
          <p className="text-xs text-slate-400">Step-by-step judge presentation scenario</p>
        </div>
      </div>

      {/* Stepper Progress Bar */}
      <div className="grid grid-cols-7 gap-1">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className={`h-2 rounded transition-all ${
              idx === currentStep ? "bg-cyan-400" : idx < currentStep ? "bg-emerald-500" : "bg-slate-800"
            }`}
            title={step.title}
          />
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
        <h4 className="text-sm font-bold text-cyan-400">{steps[currentStep].title}</h4>
        <p className="text-xs text-slate-300">{steps[currentStep].desc}</p>

        {currentStep === 0 && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg text-xs text-emerald-300 space-y-1">
            <div className="font-bold">🔒 Non-Negotiable Privacy Rule:</div>
            <div>Payload bytes opened: 0. CipherScope processes only flow-level metadata statistics. No user content or text is decrypted or logged.</div>
          </div>
        )}

        {currentStep >= 3 && result && (
          <PredictionCard result={result} />
        )}

        {currentStep === 6 && whatIfResult && (
          <div className="bg-slate-900 border border-amber-500/40 rounded-xl p-4 text-xs space-y-2">
            <div className="text-amber-400 font-bold">⚠️ What-If Result Shifted to: {whatIfResult.modified_prediction.predicted_class}</div>
            <div className="text-slate-300">Confidence dropped to: {whatIfResult.modified_prediction.confidence_percentage}% ({whatIfResult.modified_prediction.review_status})</div>
            <div className="text-slate-400 italic">{whatIfResult.change_explanation}</div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <button
          onClick={handlePrevStep}
          disabled={currentStep === 0}
          className="px-4 py-2 bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold disabled:opacity-40"
        >
          ← Previous
        </button>

        <button
          onClick={handleNextStep}
          disabled={loading || currentStep === steps.length - 1}
          className="px-5 py-2 bg-cyan-500 text-slate-950 font-bold rounded-lg text-xs hover:bg-cyan-400 transition-all disabled:opacity-40"
        >
          {loading ? "Processing..." : currentStep === steps.length - 1 ? "Demo Complete ✓" : "Next Step →"}
        </button>
      </div>
    </div>
  );
}
