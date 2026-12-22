"""
CipherScope — Input Validation Utility
Validates flow metadata inputs and CSV batch data.
"""

def validate_flow_metadata(data: dict) -> tuple[bool, str]:
    if not isinstance(data, dict):
        return False, "Input data must be a valid JSON object."

    required_fields = [
        "duration", "packet_count", "avg_packet_size", "packet_size_std",
        "bytes_sent", "bytes_received", "avg_inter_packet_time",
        "inter_packet_time_std", "protocol"
    ]

    for field in required_fields:
        if field not in data:
            return False, f"Missing required metadata field: '{field}'"

    try:
        duration = float(data["duration"])
        packet_count = int(data["packet_count"])
        avg_pkt_size = float(data["avg_packet_size"])
        bytes_sent = int(data["bytes_sent"])
        bytes_rec = int(data["bytes_received"])
        protocol = str(data["protocol"]).upper()

        if duration <= 0:
            return False, "Flow duration must be greater than 0 ms."
        if packet_count <= 0:
            return False, "Packet count must be greater than 0."
        if avg_pkt_size < 0:
            return False, "Average packet size cannot be negative."
        if bytes_sent < 0 or bytes_rec < 0:
            return False, "Bytes sent and received cannot be negative."
        if protocol not in ["TCP", "UDP"]:
            return False, f"Unsupported protocol '{protocol}'. Supported protocols: TCP, UDP."

    except (ValueError, TypeError) as e:
        return False, f"Invalid numeric format: {str(e)}"

    return True, "Valid"
