"""
CipherScope — Probability Calibration & Review Decision Module
Distinguishes raw vs calibrated confidence and assigns review status.
Rule 8: Below threshold, set status to Needs Review. Never present low-confidence predictions as certain.
"""

def calibrate_confidence(probabilities: dict, threshold: float = 0.70) -> dict:
    if not probabilities:
        return {"calibrated_confidence": 0.0, "raw_max_prob": 0.0, "review_status": "Needs Review"}

    sorted_probs = sorted(probabilities.items(), key=lambda x: x[1], reverse=True)
    top_class, top_prob = sorted_probs[0]
    second_prob = sorted_probs[1][1] if len(sorted_probs) > 1 else 0.0

    # Margin-based probability calibration penalty for close calls
    margin = top_prob - second_prob
    if top_prob > 0.85:
        calibrated = top_prob
    else:
        calibrated = top_prob * (0.85 + 0.15 * margin)

    calibrated = round(float(calibrated), 4)

    review_status = "Needs Review" if calibrated < threshold else "Verified"

    return {
        "predicted_class": top_class,
        "raw_confidence": round(float(top_prob), 4),
        "calibrated_confidence": calibrated,
        "confidence_percentage": round(calibrated * 100, 1),
        "review_status": review_status,
        "threshold_used": threshold,
        "margin": round(float(margin), 4)
    }
