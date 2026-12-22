"""
CipherScope — Pydantic API Request/Response Schemas
Strictly typed JSON data models for all backend routes.
"""

from pydantic import BaseModel
from typing import List, Dict, Optional, Any

class FlowRecordInput(BaseModel):
    flow_id: Optional[str] = "FL-DEMO-001"
    duration: float  # ms
    packet_count: int
    avg_packet_size: float  # bytes
    packet_size_std: float  # bytes
    bytes_sent: int
    bytes_received: int
    upload_download_ratio: Optional[float] = 0.0
    packets_per_second: Optional[float] = 0.0
    avg_inter_packet_time: float  # ms
    inter_packet_time_std: float  # ms
    protocol: str = "TCP"  # TCP or UDP
    label: Optional[str] = None

class PredictionResponse(BaseModel):
    flow_id: str
    predicted_class: str
    confidence: float
    confidence_percentage: float
    raw_confidence: float
    class_probabilities: Dict[str, float]
    review_status: str
    top_signals: List[str]
    engineered_features: Dict[str, Any]
    latency_ms: float
    payload_bytes_opened: int = 0
    privacy_guarantee: str = "100% Metadata Only (Zero Payload)"

class WhatIfRequest(BaseModel):
    original: Dict[str, Any]
    modified: Dict[str, Any]
    threshold: Optional[float] = 0.70

class BatchPredictionRequest(BaseModel):
    rows: List[Dict[str, Any]]
    threshold: Optional[float] = 0.70

class EvaluationMetrics(BaseModel):
    accuracy: float
    precision: float
    recall: float
    f1: float
    confusion_matrix: List[List[int]]
    classes: List[str]
    train_size: int
    test_size: int
    methods_compared: List[Dict[str, Any]]
    per_class_metrics: List[Dict[str, Any]]
    is_trained: bool = True
    demo_only: bool = False
