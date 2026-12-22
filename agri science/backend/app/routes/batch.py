"""
CipherScope — Batch CSV Prediction Route
"""

from fastapi import APIRouter, HTTPException
from backend.app.schemas import BatchPredictionRequest
from backend.ml.predict import predict_flow
from backend.utils.validation import validate_flow_metadata
from backend.utils.privacy import verify_privacy

router = APIRouter()

@router.post("/predict/batch")
def predict_batch(req: BatchPredictionRequest):
    rows = req.rows
    threshold = req.threshold or 0.70

    if not rows or not isinstance(rows, list):
        raise HTTPException(status_code=400, detail="Batch request must include a list of flow rows.")

    results = []
    review_queue = []
    invalid_rows = 0

    for idx, row in enumerate(rows):
        try:
            verify_privacy(row)
            valid, msg = validate_flow_metadata(row)
            if not valid:
                invalid_rows += 1
                continue

            pred = predict_flow(row, threshold=threshold)
            results.append(pred)

            if pred["review_status"] == "Needs Review":
                review_queue.append({
                    "flow_id": pred["flow_id"],
                    "predicted_class": pred["predicted_class"],
                    "confidence": pred["confidence"],
                    "key_signals": pred["top_signals"][:2],
                    "timestamp": "2026-10-03 Live Flow",
                    "status": "Needs Review",
                    "raw_metadata": row
                })
        except Exception:
            invalid_rows += 1

    return {
        "total_processed": len(results),
        "invalid_rows_skipped": invalid_rows,
        "predictions": results,
        "review_queue": review_queue,
        "payload_bytes_opened": 0
    }
