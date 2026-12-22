"""
CipherScope — Built-In Sample Flows Route
"""

from fastapi import APIRouter

router = APIRouter()

DEMO_SAMPLES = [
    {
        "id": "sample-video-1",
        "name": "4K Video Stream (YouTube / Netflix)",
        "flow_id": "FL-VID-8091",
        "description": "2-minute flow, heavy download data, large steady packets (~1400B), low inter-packet delay.",
        "category": "Video Streaming",
        "data": {
            "duration": 120000,
            "packet_count": 7200,
            "avg_packet_size": 1420.5,
            "packet_size_std": 185.2,
            "bytes_sent": 350000,
            "bytes_received": 18500000,
            "upload_download_ratio": 0.0189,
            "packets_per_second": 60.0,
            "avg_inter_packet_time": 16.6,
            "inter_packet_time_std": 4.8,
            "protocol": "TCP"
        }
    },
    {
        "id": "sample-voice-1",
        "name": "VoIP Voice Call (WhatsApp / Zoom Call)",
        "flow_id": "FL-VOI-3312",
        "description": "Steady 20ms audio frames, symmetric bi-directional upload/download, small payload packets.",
        "category": "Voice/Call",
        "data": {
            "duration": 60000,
            "packet_count": 3000,
            "avg_packet_size": 160.0,
            "packet_size_std": 18.5,
            "bytes_sent": 480000,
            "bytes_received": 480000,
            "upload_download_ratio": 1.0000,
            "packets_per_second": 50.0,
            "avg_inter_packet_time": 20.0,
            "inter_packet_time_std": 2.1,
            "protocol": "UDP"
        }
    },
    {
        "id": "sample-web-1",
        "name": "Web Surfing (HTTPS Page Loads)",
        "flow_id": "FL-WEB-5521",
        "description": "Bursty activity, mixed packet sizes, long idle gaps between page requests.",
        "category": "Web Browsing",
        "data": {
            "duration": 30000,
            "packet_count": 450,
            "avg_packet_size": 620.0,
            "packet_size_std": 480.0,
            "bytes_sent": 85000,
            "bytes_received": 450000,
            "upload_download_ratio": 0.1889,
            "packets_per_second": 15.0,
            "avg_inter_packet_time": 120.0,
            "inter_packet_time_std": 210.0,
            "protocol": "TCP"
        }
    },
    {
        "id": "sample-ftp-1",
        "name": "Large ISO File Transfer (FTP / HTTPS Direct)",
        "flow_id": "FL-FTP-9941",
        "description": "Continuous maximum MTU packet flow (1460B), high throughput, low delay.",
        "category": "File Transfer",
        "data": {
            "duration": 45000,
            "packet_count": 22500,
            "avg_packet_size": 1460.0,
            "packet_size_std": 65.0,
            "bytes_sent": 650000,
            "bytes_received": 45000000,
            "upload_download_ratio": 0.0144,
            "packets_per_second": 500.0,
            "avg_inter_packet_time": 2.0,
            "inter_packet_time_std": 1.2,
            "protocol": "TCP"
        }
    },
    {
        "id": "sample-game-1",
        "name": "Multiplayer Gaming (Valorant / FPS State Sync)",
        "flow_id": "FL-GAM-7123",
        "description": "Tiny UDP packets, high tick-rate (60 pps), balanced client-server updates.",
        "category": "Gaming",
        "data": {
            "duration": 180000,
            "packet_count": 14400,
            "avg_packet_size": 110.0,
            "packet_size_std": 25.0,
            "bytes_sent": 1200000,
            "bytes_received": 1600000,
            "upload_download_ratio": 0.7500,
            "packets_per_second": 80.0,
            "avg_inter_packet_time": 12.5,
            "inter_packet_time_std": 3.2,
            "protocol": "UDP"
        }
    },
    {
        "id": "sample-review-1",
        "name": "Unusual Low-Confidence Mixed Flow (Borderline)",
        "flow_id": "FL-UNC-1049",
        "description": "Overlapping metrics triggering 'Needs Review' status for Review Queue.",
        "category": "Needs Review",
        "data": {
            "duration": 25000,
            "packet_count": 800,
            "avg_packet_size": 420.0,
            "packet_size_std": 180.0,
            "bytes_sent": 250000,
            "bytes_received": 350000,
            "upload_download_ratio": 0.7143,
            "packets_per_second": 32.0,
            "avg_inter_packet_time": 31.25,
            "inter_packet_time_std": 25.0,
            "protocol": "TCP"
        }
    }
]

@router.get("/samples")
def get_samples():
    return {
        "count": len(DEMO_SAMPLES),
        "samples": DEMO_SAMPLES,
        "payload_bytes_opened": 0
    }
