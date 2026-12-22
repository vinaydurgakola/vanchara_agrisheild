"""
CipherScope — What-If Lab Route
Compares original vs modified flow metadata and computes class shift & confidence delta.
"""

from fastapi import APIRouter, HTTPException
from backend.app.schemas import WhatIfRequest
from backend.ml.predict import predict_flow
from backend.utils.validation import validate_flow_metadata
from backend.utils.privacy import verify_privacy

router = APIRouter()

@router.post("/what-if")
def analyze_what_if(req: WhatIfRequest):
    orig_data = req.original
    mod_data = req.modified
    threshold = req.threshold or 0.70

    verify_privacy(orig_data)
    verify_privacy(mod_data)

    valid_orig, msg1 = validate_flow_metadata(orig_data)
    valid_mod, msg2 = validate_flow_metadata(mod_data)

    if not valid_orig:
        raise HTTPException(status_code=400, detail=f"Original metadata invalid: {msg1}")
    if not valid_mod:
        raise HTTPException(status_code=400, detail=f"Modified metadata invalid: {msg2}")

    orig_pred = predict_flow(orig_data, threshold=threshold)
    mod_pred = predict_flow(mod_data, threshold=threshold)

    changed_fields = {}
    for k in mod_data.keys():
        if k in orig_data and orig_data[k] != mod_data[k]:
            changed_fields[k] = {
                "before": orig_data[k],
                "after": mod_data[k]
            }

    conf_delta = round(mod_pred["confidence"] - orig_pred["confidence"], 4)
    class_changed = orig_pred["predicted_class"] != mod_pred["predicted_class"]

    if class_changed:
        change_explanation = f"Altering flow metadata ({', '.join(changed_fields.keys())}) shifted prediction from '{orig_pred['predicted_class']}' to '{mod_pred['predicted_class']}'."
    else:
        change_explanation = f"Metadata adjustment changed prediction confidence by {conf_delta*100:+.1f}%, keeping class as '{orig_pred['predicted_class']}'."

    return {
        "original_prediction": orig_pred,
        "modified_prediction": mod_pred,
        "changed_fields": changed_fields,
        "class_changed": class_changed,
        "confidence_delta": conf_delta,
        "change_explanation": change_explanation,
        "payload_bytes_opened": 0
    }
