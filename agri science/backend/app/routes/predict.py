"""
CipherScope — Predict & Feature Extraction Routes
"""

from fastapi import APIRouter, HTTPException
from backend.app.schemas import FlowRecordInput, PredictionResponse
from backend.ml.predict import predict_flow
from backend.ml.feature_engineering import extract_features
from backend.utils.validation import validate_flow_metadata
from backend.utils.privacy import verify_privacy

router = APIRouter()

@router.post("/features")
def get_features(flow: FlowRecordInput):
    data = flow.model_dump()
    verify_privacy(data)
    valid, err_msg = validate_flow_metadata(data)
    if not valid:
        raise HTTPException(status_code=400, detail=err_msg)

    engineered = extract_features(data)
    return {
        "flow_id": flow.flow_id,
        "input_metadata": data,
        "engineered_features": engineered,
        "payload_bytes_opened": 0
    }

@router.post("/predict", response_model=PredictionResponse)
def predict(flow: FlowRecordInput, threshold: float = 0.70):
    data = flow.model_dump()
    verify_privacy(data)
    valid, err_msg = validate_flow_metadata(data)
    if not valid:
        raise HTTPException(status_code=400, detail=err_msg)

    result = predict_flow(data, threshold=threshold)
    return result
