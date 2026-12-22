const API_BASE_URL = window.location.origin;

export async function fetchHealth() {
  const res = await fetch(`${API_BASE_URL}/health`);
  return res.json();
}

export async function predictFlow(flowMetadata, threshold = 0.70) {
  const res = await fetch(`${API_BASE_URL}/predict?threshold=${threshold}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(flowMetadata)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Prediction request failed");
  }
  return res.json();
}

export async function analyzeWhatIf(original, modified, threshold = 0.70) {
  const res = await fetch(`${API_BASE_URL}/what-if`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ original, modified, threshold })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "What-If request failed");
  }
  return res.json();
}

export async function predictBatch(rows, threshold = 0.70) {
  const res = await fetch(`${API_BASE_URL}/predict/batch`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows, threshold })
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Batch prediction request failed");
  }
  return res.json();
}

export async function fetchEvaluation() {
  const res = await fetch(`${API_BASE_URL}/evaluation`);
  return res.json();
}

export async function fetchSamples() {
  const res = await fetch(`${API_BASE_URL}/samples`);
  return res.json();
}
