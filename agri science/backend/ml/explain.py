"""
CipherScope — Why This Result Explanation Generator
Generates human-readable signal evidence for every traffic prediction.
Rule 9: Phrase as evidence/signals used by classifier; do not claim a feature proves identity.
"""

def generate_explanation(predicted_class: str, features: dict, confidence: float) -> list[str]:
    signals = []

    avg_size = features.get("avg_packet_size", 0)
    size_std = features.get("packet_size_std", 0)
    ratio = features.get("upload_download_ratio", 0)
    pps = features.get("packets_per_second", 0)
    ipt = features.get("avg_inter_packet_time", 0)
    ipt_std = features.get("inter_packet_time_std", 0)
    protocol = "TCP" if features.get("protocol_tcp", 1) == 1 else "UDP"
    duration_sec = features.get("duration", 0) / 1000.0

    if predicted_class == "Video Streaming":
        signals.append(f"Heavy asymmetric download traffic (up/down ratio {ratio:.3f}) with {features.get('bytes_received', 0)/1e6:.2f} MB payload metadata received.")
        signals.append(f"Large, consistent packet sizes (avg {avg_size:.1f} bytes, std {size_std:.1f} bytes) characteristic of video chunk downloads.")
        signals.append(f"High continuous packet throughput ({pps:.1f} pps) with low inter-packet delay (~{ipt:.1f} ms).")

    elif predicted_class == "Voice/Call":
        signals.append(f"Symmetric bi-directional flow (upload/download ratio {ratio:.2f}) typical of real-time audio streams.")
        signals.append(f"Small uniform packet payload sizes (avg {avg_size:.1f} bytes) with minimal variation (std {size_std:.1f} bytes).")
        signals.append(f"Fixed inter-packet frame pacing (~{ipt:.1f} ms gap, std {ipt_std:.1f} ms) over {protocol} protocol.")

    elif predicted_class == "Web Browsing":
        signals.append(f"Bursty packet activity with variable inter-packet arrival gaps (avg {ipt:.1f} ms, std {ipt_std:.1f} ms).")
        signals.append(f"Moderate packet size variation (avg {avg_size:.1f} bytes, std {size_std:.1f} bytes) reflecting page assets & requests.")
        signals.append(f"Intermittent throughput rate ({pps:.1f} packets/sec) over {protocol}.")

    elif predicted_class == "File Transfer":
        signals.append(f"Maximum MTU packet sizes (avg {avg_size:.1f} bytes) with narrow variance (std {size_std:.1f} bytes).")
        signals.append(f"Extremely high sustained data throughput ({pps:.1f} pps) and near-zero inter-packet delay (~{ipt:.1f} ms).")
        signals.append(f"Dominant unidirectional stream (upload/download ratio {ratio:.4f}).")

    elif predicted_class == "Gaming":
        signals.append(f"Tiny high-frequency telemetry packets (avg {avg_size:.1f} bytes) sent over {protocol}.")
        signals.append(f"Steady tick-rate interval (~{ipt:.1f} ms inter-packet time, ~{pps:.0f} pps state updates).")
        signals.append(f"Balanced client-server state synchronization (ratio {ratio:.2f}).")

    else:  # Other
        signals.append(f"Mixed flow metrics over {duration_sec:.1f}s duration without clear streaming or real-time voice signature.")
        signals.append(f"Average packet size {avg_size:.1f} bytes, {pps:.1f} pps packet rate.")

    if confidence < 0.70:
        signals.append(f"Notice: Prediction confidence ({confidence*100:.1f}%) is below default threshold. Flagged for Review Queue.")

    return signals
