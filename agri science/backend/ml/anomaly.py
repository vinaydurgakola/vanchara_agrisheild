"""
CipherScope — Unusual & Suspicious Traffic Detection Engine
Analyzes 100% non-payload flow metadata and engineered features to detect:
- Spam-like / Bot Flooding & Micro-Packet Storms
- Data Exfiltration / Abnormal Outbound Upload Surges
- Automated Robotic C2 Beaconing (Rigid Inter-Packet Timing)
- Rapid Port/Service Scanning & Short-Burst Probing
- Extreme Volumetric / Bandwidth Anomalies
PAYLOAD BYTES OPENED: 0 (Strict Privacy Rule Enforced)
"""

from backend.ml.feature_engineering import extract_features


def analyze_anomaly(raw_metadata: dict, engineered: dict = None) -> dict:
    """
    Evaluates all base and engineered metadata features to compute a multi-factor
    suspicion/anomaly profile without inspecting a single byte of packet payload.
    """
    if engineered is None:
        engineered = extract_features(raw_metadata)

    duration = float(engineered.get("duration", 0.0))
    packet_count = int(engineered.get("packet_count", 0))
    avg_pkt_size = float(engineered.get("avg_packet_size", 0.0))
    pkt_size_std = float(engineered.get("packet_size_std", 0.0))
    bytes_sent = int(engineered.get("bytes_sent", 0))
    bytes_received = int(engineered.get("bytes_received", 0))
    up_down_ratio = float(engineered.get("upload_download_ratio", 0.0))
    pps = float(engineered.get("packets_per_second", 0.0))
    bps = float(engineered.get("bytes_per_second", 0.0))
    avg_ipt = float(engineered.get("avg_inter_packet_time", 0.0))
    ipt_std = float(engineered.get("inter_packet_time_std", 0.0))
    pkt_size_cv = float(engineered.get("packet_size_cv", 0.0))
    ipt_cv = float(engineered.get("inter_packet_cv", 0.0))
    protocol = "TCP" if engineered.get("protocol_tcp", 1.0) == 1.0 else "UDP"

    anomaly_score = 0
    detected_flags = []
    threat_categories = []
    feature_diagnostics = []

    # 1. Packet Rate & Micro-Packet Spam / Flood Analysis (pps, avg_packet_size,avg_inter_packet_time)
    if pps > 800 or (pps > 250 and avg_pkt_size < 120):
        pts = 40 if pps > 1000 else 30
        anomaly_score += pts
        threat_categories.append("Spam / Packet Flood")
        detected_flags.append(
            f"High-frequency packet burst ({pps:.1f} pkt/s) with small average frame size ({avg_pkt_size:.1f} B) indicates spam/bot flooding."
        )
        rate_status = "Critical Anomaly"
    elif pps > 400:
        anomaly_score += 18
        threat_categories.append("High-Rate Burst")
        detected_flags.append(
            f"Elevated packet transmission rate ({pps:.1f} pkt/s) exceeds typical interactive session baselines."
        )
        rate_status = "Elevated"
    else:
        rate_status = "Normal"

    feature_diagnostics.append({
        "feature": "Packet Rate & Frame Density",
        "metrics": f"{pps:.1f} PPS | Avg {avg_pkt_size:.1f} B",
        "status": rate_status,
        "insight": "Detects micro-packet spam floods, DDoS bursts, and automated credential stuffing."
    })

    # 2. Directional Symmetry & Outbound Exfiltration Analysis (bytes_sent, bytes_received, upload_download_ratio)
    if up_down_ratio > 4.0 and bytes_sent > 500000:
        anomaly_score += 35
        threat_categories.append("Outbound Data Exfiltration / Bulk Spam")
        detected_flags.append(
            f"Severe upload-heavy asymmetry (Up/Down Ratio: {up_down_ratio:.2f}x, Sent: {bytes_sent:,} B) suggests unauthorized data exfiltration or bulk spam dispatch."
        )
        dir_status = "Critical Anomaly"
    elif up_down_ratio > 2.0 and bytes_sent > 100000:
        anomaly_score += 20
        threat_categories.append("Unusual Upload Asymmetry")
        detected_flags.append(
            f"Outbound traffic ({bytes_sent:,} B) is {up_down_ratio:.2f}x larger than inbound responses ({bytes_received:,} B)."
        )
        dir_status = "Suspicious"
    elif bytes_received == 0 and bytes_sent > 2000:
        anomaly_score += 32
        threat_categories.append("One-Way Blind Flood / Spoofing")
        detected_flags.append(
            f"Unidirectional outbound flow ({bytes_sent:,} B sent, 0 B received) indicates blind UDP/SYN spam or unanswered probing."
        )
        dir_status = "Critical Anomaly"
    else:
        dir_status = "Normal"

    feature_diagnostics.append({
        "feature": "Directional Volume Ratio",
        "metrics": f"Ratio {up_down_ratio:.3f} ({bytes_sent:,}B ↑ / {bytes_received:,}B ↓)",
        "status": dir_status,
        "insight": "Analyzes upload/download balance to catch outbound spam relays and covert data exfiltration."
    })

    # 3. Inter-Packet Timing Regularity & Robotic C2 Beaconing (avg_inter_packet_time, inter_packet_time_std, inter_packet_cv)
    if packet_count >= 50 and ipt_cv < 0.05 and avg_ipt > 5.0:
        anomaly_score += 28
        threat_categories.append("Robotic Beaconing / Automated Bot")
        detected_flags.append(
            f"Extremely rigid inter-packet timing (CV: {ipt_cv:.4f}, Std: {ipt_std:.2f} ms over {avg_ipt:.1f} ms) exhibits machine-generated heartbeat behavior."
        )
        timing_status = "Suspicious"
    elif avg_ipt < 1.0 and packet_count > 500:
        anomaly_score += 22
        threat_categories.append("Sub-Millisecond Flood")
        detected_flags.append(
            f"Sub-millisecond inter-packet gap ({avg_ipt:.2f} ms) sustained across {packet_count:,} packets indicates scripted flood generation."
        )
        timing_status = "Elevated"
    else:
        timing_status = "Normal"

    feature_diagnostics.append({
        "feature": "Inter-Packet Timing Cadence",
        "metrics": f"Avg {avg_ipt:.2f} ms | Std {ipt_std:.2f} ms (CV: {ipt_cv:.2f})",
        "status": timing_status,
        "insight": "Inspects timing jitter (CV) to separate human/organic traffic from robotic scripts and C2 beacons."
    })

    # 4. Packet Size Entropy & Uniformity Analysis (avg_packet_size, packet_size_std, packet_size_cv)
    if avg_pkt_size < 90 and packet_count > 200:
        anomaly_score += 25
        threat_categories.append("Micro-Packet Probing / SYN Spam")
        detected_flags.append(
            f"Sustained tiny packets ({avg_pkt_size:.1f} B avg across {packet_count:,} pkts) characteristic of TCP SYN/ACK floods or port scanning."
        )
        size_status = "Suspicious"
    elif pkt_size_cv < 0.02 and packet_count > 300 and avg_pkt_size < 400:
        anomaly_score += 18
        threat_categories.append("Fixed-Frame Automated Stream")
        detected_flags.append(
            f"Near-zero packet size variance (CV: {pkt_size_cv:.4f}, Std: {pkt_size_std:.1f} B) indicates fixed-size automated payload framing."
        )
        size_status = "Elevated"
    else:
        size_status = "Normal"

    feature_diagnostics.append({
        "feature": "Packet Size Dispersion",
        "metrics": f"Avg {avg_pkt_size:.1f} B | Std {pkt_size_std:.1f} B (CV: {pkt_size_cv:.2f})",
        "status": size_status,
        "insight": "Evaluates frame size variance to spot fixed-size spam templates and header-only flood packets."
    })

    # 5. Session Duration & Volumetric Intensity (duration, packet_count, bytes_per_second, protocol)
    if duration < 3000 and packet_count > 1000:
        anomaly_score += 25
        threat_categories.append("Short-Lived Spike / Burst Attack")
        detected_flags.append(
            f"Compressed high-density spike ({packet_count:,} packets crammed into {duration:.0f} ms) typical of rapid burst scanning."
        )
        vol_status = "Suspicious"
    elif bps > 25_000_000:  # > 25 MB/s
        anomaly_score += 15
        threat_categories.append("Extreme Bandwidth Surge")
        detected_flags.append(
            f"Unusually high throughput ({bps / 1_000_000:.2f} MB/s over {protocol}) warrants bandwidth abuse inspection."
        )
        vol_status = "Elevated"
    else:
        vol_status = "Normal"

    feature_diagnostics.append({
        "feature": "Session Duration & Throughput",
        "metrics": f"{duration:.0f} ms | {bps / 1000:.1f} KB/s ({protocol})",
        "status": vol_status,
        "insight": "Monitors flow lifespan and byte velocity to catch sudden volumetric spikes and hit-and-run scans."
    })

    # Cap score at 100
    anomaly_score = min(100, int(round(anomaly_score)))

    # Determine Risk Level & Verdict
    if anomaly_score >= 60:
        risk_level = "High Risk (Suspicious / Spam)"
        verdict = "Suspicious / Spam-Like"
        is_suspicious = True
        recommendation = "Isolate flow immediately, apply rate-limiting, and block source/destination tuple at perimeter firewall."
    elif anomaly_score >= 30:
        risk_level = "Medium Risk (Unusual Behavior)"
        verdict = "Unusual Traffic"
        is_suspicious = True
        recommendation = "Flag session for SOC inspection and monitor source host for repeated anomalous metadata patterns."
    else:
        risk_level = "Low Risk (Normal Baseline)"
        verdict = "Normal / Benign"
        is_suspicious = False
        recommendation = "No intervention required. Flow metadata aligns with standard encrypted application profiles."
        if not detected_flags:
            detected_flags.append(
                "All 11 base and engineered metadata parameters fall within normal organic traffic thresholds."
            )

    primary_threat = threat_categories[0] if threat_categories else "None (Benign Flow)"

    return {
        "anomaly_score": anomaly_score,
        "risk_level": risk_level,
        "verdict": verdict,
        "is_suspicious": is_suspicious,
        "primary_threat": primary_threat,
        "threat_categories": threat_categories,
        "detected_flags": detected_flags,
        "feature_diagnostics": feature_diagnostics,
        "recommendation": recommendation,
        "payload_bytes_opened": 0
    }


SUSPICIOUS_PRESETS = [
    {
        "id": "preset-spam-bot",
        "name": "Automated Spam / Credential Flood",
        "badge": "High Risk",
        "description": "High-rate small packets, upload-heavy asymmetry, and rigid robotic inter-packet timing.",
        "data": {
            "flow_id": "FL-SPM-9012",
            "duration": 8000,
            "packet_count": 7600,
            "avg_packet_size": 95.0,
            "packet_size_std": 2.5,
            "bytes_sent": 722000,
            "bytes_received": 45000,
            "avg_inter_packet_time": 1.05,
            "inter_packet_time_std": 0.02,
            "protocol": "TCP"
        }
    },
    {
        "id": "preset-exfil",
        "name": "Covert Outbound Data Exfiltration",
        "badge": "High Risk",
        "description": "Massive outbound byte surge (14.5 MB sent vs 120 KB received) with rapid sustained framing.",
        "data": {
            "flow_id": "FL-EXF-4410",
            "duration": 25000,
            "packet_count": 10500,
            "avg_packet_size": 1380.0,
            "packet_size_std": 15.0,
            "bytes_sent": 14500000,
            "bytes_received": 120000,
            "avg_inter_packet_time": 2.3,
            "inter_packet_time_std": 0.05,
            "protocol": "TCP"
        }
    },
    {
        "id": "preset-c2-beacon",
        "name": "Robotic C2 Heartbeat Beaconing",
        "badge": "Medium Risk",
        "description": "Near-zero timing jitter (CV < 0.02) and fixed-size encrypted keep-alive frames.",
        "data": {
            "flow_id": "FL-C2B-7731",
            "duration": 60000,
            "packet_count": 600,
            "avg_packet_size": 128.0,
            "packet_size_std": 1.0,
            "bytes_sent": 76800,
            "bytes_received": 15000,
            "avg_inter_packet_time": 100.0,
            "inter_packet_time_std": 0.4,
            "protocol": "UDP"
        }
    },
    {
        "id": "preset-normal-web",
        "name": "Normal Organic HTTPS Session",
        "badge": "Normal",
        "description": "Standard human web browsing with natural timing jitter and download-heavy ratio.",
        "data": {
            "flow_id": "FL-NRM-2048",
            "duration": 35000,
            "packet_count": 520,
            "avg_packet_size": 640.0,
            "packet_size_std": 460.0,
            "bytes_sent": 92000,
            "bytes_received": 480000,
            "avg_inter_packet_time": 115.0,
            "inter_packet_time_std": 195.0,
            "protocol": "TCP"
        }
    }
]
