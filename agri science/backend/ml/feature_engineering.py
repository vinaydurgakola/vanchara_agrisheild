"""
CipherScope — Feature Engineering Module
Converts raw metadata inputs into normalized feature vectors for the Random Forest classifier.
PAYLOAD BYTES OPENED: 0 (Privacy Rule Enforced)
"""

def extract_features(raw_data: dict) -> dict:
    duration = float(raw_data.get("duration", 0.0))
    packet_count = int(raw_data.get("packet_count", 0))
    avg_packet_size = float(raw_data.get("avg_packet_size", 0.0))
    packet_size_std = float(raw_data.get("packet_size_std", 0.0))
    bytes_sent = int(raw_data.get("bytes_sent", 0))
    bytes_received = int(raw_data.get("bytes_received", 0))
    avg_inter_packet_time = float(raw_data.get("avg_inter_packet_time", 0.0))
    inter_packet_time_std = float(raw_data.get("inter_packet_time_std", 0.0))
    protocol = str(raw_data.get("protocol", "TCP")).upper()

    # Calculate upload/download ratio if omitted or zero
    if bytes_received > 0:
        up_down_ratio = bytes_sent / bytes_received
    else:
        up_down_ratio = float(raw_data.get("upload_download_ratio", 0.0))

    # Calculate packets per second if omitted
    dur_sec = max(duration, 1.0) / 1000.0
    if dur_sec > 0:
        pps = packet_count / dur_sec
    else:
        pps = float(raw_data.get("packets_per_second", 0.0))

    bytes_per_sec = (bytes_sent + bytes_received) / max(dur_sec, 0.001)
    packet_size_cv = packet_size_std / max(avg_packet_size, 0.001)
    inter_packet_cv = inter_packet_time_std / max(avg_inter_packet_time, 0.001)
    protocol_tcp = 1.0 if protocol == "TCP" else 0.0

    engineered = {
        "duration": duration,
        "packet_count": packet_count,
        "avg_packet_size": avg_packet_size,
        "packet_size_std": packet_size_std,
        "bytes_sent": bytes_sent,
        "bytes_received": bytes_received,
        "upload_download_ratio": round(up_down_ratio, 4),
        "packets_per_second": round(pps, 2),
        "bytes_per_second": round(bytes_per_sec, 2),
        "avg_inter_packet_time": avg_inter_packet_time,
        "inter_packet_time_std": inter_packet_time_std,
        "packet_size_cv": round(packet_size_cv, 4),
        "inter_packet_cv": round(inter_packet_cv, 4),
        "protocol_tcp": protocol_tcp
    }

    return engineered
