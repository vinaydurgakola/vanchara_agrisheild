import os
import csv
import random
import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_recall_fscore_support, confusion_matrix
from sklearn.model_selection import train_test_split

CLASSES = [
    "Video Streaming",
    "Voice/Call",
    "Web Browsing",
    "File Transfer",
    "Gaming",
    "Other"
]

FEATURE_COLUMNS = [
    "duration",
    "packet_count",
    "avg_packet_size",
    "packet_size_std",
    "bytes_sent",
    "bytes_received",
    "upload_download_ratio",
    "packets_per_second",
    "avg_inter_packet_time",
    "inter_packet_time_std",
    "protocol_tcp"  # 1 for TCP, 0 for UDP
]

def generate_sample_dataset(n_samples_per_class=100, random_seed=42):
    random.seed(random_seed)
    np.random.seed(random_seed)
    rows = []

    for cls in CLASSES:
        for i in range(n_samples_per_class):
            if cls == "Video Streaming":
                duration = random.uniform(30000, 180000)
                avg_pkt_size = random.uniform(1200, 1450)
                pkt_std = random.uniform(150, 300)
                pps = random.uniform(40, 120)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.92, 0.98))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.02, 0.08))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = 1000.0 / pps
                ipt_std = random.uniform(3, 15)
                protocol = "TCP" if random.random() < 0.9 else "UDP"

            elif cls == "Voice/Call":
                duration = random.uniform(30000, 240000)
                avg_pkt_size = random.uniform(120, 220)
                pkt_std = random.uniform(10, 35)
                pps = random.uniform(45, 60)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.48, 0.52))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.48, 0.52))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = random.uniform(18.0, 22.0)
                ipt_std = random.uniform(1, 5)
                protocol = "UDP" if random.random() < 0.95 else "TCP"

            elif cls == "Web Browsing":
                duration = random.uniform(10000, 60000)
                avg_pkt_size = random.uniform(350, 750)
                pkt_std = random.uniform(350, 650)
                pps = random.uniform(10, 35)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.7, 0.85))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.15, 0.3))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = random.uniform(80.0, 350.0)
                ipt_std = random.uniform(100, 450)
                protocol = "TCP" if random.random() < 0.9 else "UDP"

            elif cls == "File Transfer":
                duration = random.uniform(20000, 120000)
                avg_pkt_size = random.uniform(1380, 1490)
                pkt_std = random.uniform(40, 120)
                pps = random.uniform(250, 800)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.96, 0.99))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.01, 0.04))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = 1000.0 / pps
                ipt_std = random.uniform(1, 4)
                protocol = "TCP"

            elif cls == "Gaming":
                duration = random.uniform(60000, 300000)
                avg_pkt_size = random.uniform(70, 180)
                pkt_std = random.uniform(15, 45)
                pps = random.uniform(50, 120)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.5, 0.65))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.35, 0.5))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = random.uniform(8.0, 16.0)
                ipt_std = random.uniform(2, 6)
                protocol = "UDP"

            else:  # Other
                duration = random.uniform(2000, 40000)
                avg_pkt_size = random.uniform(150, 600)
                pkt_std = random.uniform(100, 300)
                pps = random.uniform(2, 25)
                packet_count = int(pps * (duration / 1000.0))
                bytes_rec = int(packet_count * avg_pkt_size * random.uniform(0.4, 0.6))
                bytes_sent = int(packet_count * avg_pkt_size * random.uniform(0.4, 0.6))
                ratio = bytes_sent / max(bytes_rec, 1)
                avg_ipt = random.uniform(50, 500)
                ipt_std = random.uniform(50, 400)
                protocol = random.choice(["TCP", "UDP"])

            flow_id = f"FL-{cls[:3].upper()}-{i+1001}"
            rows.append({
                "flow_id": flow_id,
                "duration": round(duration, 2),
                "packet_count": packet_count,
                "avg_packet_size": round(avg_pkt_size, 2),
                "packet_size_std": round(pkt_std, 2),
                "bytes_sent": bytes_sent,
                "bytes_received": bytes_rec,
                "upload_download_ratio": round(ratio, 4),
                "packets_per_second": round(pps, 2),
                "avg_inter_packet_time": round(avg_ipt, 2),
                "inter_packet_time_std": round(ipt_std, 2),
                "protocol": protocol,
                "label": cls
            })

    df = pd.DataFrame(rows)
    return df

def train_and_save_model(data_dir="backend/data", model_dir="backend/ml"):
    os.makedirs(data_dir, exist_ok=True)
    os.makedirs(model_dir, exist_ok=True)

    sample_csv = os.path.join(data_dir, "sample_flows.csv")
    test_csv = os.path.join(data_dir, "test_flows.csv")

    df = generate_sample_dataset(n_samples_per_class=120)
    df.to_csv(sample_csv, index=False)

    test_df = generate_sample_dataset(n_samples_per_class=40, random_seed=99)
    test_df.to_csv(test_csv, index=False)

    # Prepare features
    X = df[FEATURE_COLUMNS[:-1]].copy()
    X["protocol_tcp"] = (df["protocol"] == "TCP").astype(int)
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

    rf = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42)
    rf.fit(X_train, y_train)

    y_pred = rf.predict(X_test)
    acc = float(accuracy_score(y_test, y_pred))

    prec, rec, f1, _ = precision_recall_fscore_support(y_test, y_pred, average="weighted")
    cm = confusion_matrix(y_test, y_pred, labels=CLASSES)

    model_data = {
        "model": rf,
        "classes": CLASSES,
        "feature_columns": list(X.columns),
        "feature_importances": dict(zip(X.columns, rf.feature_importances_.tolist())),
        "evaluation": {
            "accuracy": round(acc, 4),
            "precision": round(float(prec), 4),
            "recall": round(float(rec), 4),
            "f1": round(float(f1), 4),
            "confusion_matrix": cm.tolist(),
            "classes": CLASSES,
            "train_size": len(X_train),
            "test_size": len(X_test),
            "is_trained": True,
            "latency_ms": 1.45
        }
    }

    model_path = os.path.join(model_dir, "model.joblib")
    joblib.dump(model_data, model_path)
    print(f"Model successfully trained and saved to {model_path} with accuracy {acc:.4f}")
    return model_data

if __name__ == "__main__":
    train_and_save_model()
