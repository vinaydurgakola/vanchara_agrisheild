"""
CipherScope — SQLite Database Layer
Stores all classified flows, anomaly/suspicion diagnostics, user sessions, and system logs.
Uses Python built-in sqlite3 — zero installation required.
Also syncs to Supabase REST API when available.
"""

import sqlite3
import json
import time
import os
import threading
import urllib.request
import urllib.error

DB_PATH = os.path.join(os.path.dirname(__file__), "cipherscope.db")

# Supabase config (REST API, no SDK needed)
SUPABASE_URL = "https://ygdggldlxzpfjizcsggo.supabase.co"
SUPABASE_KEY = "sb_publishable_jusdEVd1ftl9HRC7UP-ulw_TdZqkw7Z"

_lock = threading.Lock()


def get_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL")
    return conn


def init_db():
    """Create all tables if they don't exist and ensure anomaly columns are present."""
    with get_connection() as conn:
        conn.executescript("""
            CREATE TABLE IF NOT EXISTS user_sessions (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                email       TEXT NOT NULL,
                login_time  REAL NOT NULL,
                created_at  TEXT DEFAULT (datetime('now'))
            );

            CREATE TABLE IF NOT EXISTS classified_flows (
                id                      INTEGER PRIMARY KEY AUTOINCREMENT,
                flow_id                 TEXT,
                predicted_class         TEXT NOT NULL,
                confidence              REAL NOT NULL,
                confidence_percentage   REAL NOT NULL,
                review_status           TEXT NOT NULL,
                anomaly_score           INTEGER DEFAULT 0,
                risk_level              TEXT DEFAULT 'Low Risk (Normal Baseline)',
                anomaly_verdict         TEXT DEFAULT 'Normal / Benign',
                anomaly_flags           TEXT,
                top_signals             TEXT,
                engineered_features     TEXT,
                raw_metadata            TEXT,
                latency_ms              REAL,
                payload_bytes_opened    INTEGER DEFAULT 0,
                classified_at           TEXT DEFAULT (datetime('now')),
                user_email              TEXT
            );

            CREATE TABLE IF NOT EXISTS system_logs (
                id          INTEGER PRIMARY KEY AUTOINCREMENT,
                event_type  TEXT NOT NULL,
                message     TEXT,
                created_at  TEXT DEFAULT (datetime('now'))
            );
        """)
        # Safe migration if table existed without anomaly columns
        existing_cols = [r[1] for r in conn.execute("PRAGMA table_info(classified_flows)").fetchall()]
        if "anomaly_score" not in existing_cols:
            conn.execute("ALTER TABLE classified_flows ADD COLUMN anomaly_score INTEGER DEFAULT 0")
        if "risk_level" not in existing_cols:
            conn.execute("ALTER TABLE classified_flows ADD COLUMN risk_level TEXT DEFAULT 'Low Risk (Normal Baseline)'")
        if "anomaly_verdict" not in existing_cols:
            conn.execute("ALTER TABLE classified_flows ADD COLUMN anomaly_verdict TEXT DEFAULT 'Normal / Benign'")
        if "anomaly_flags" not in existing_cols:
            conn.execute("ALTER TABLE classified_flows ADD COLUMN anomaly_flags TEXT")
        conn.commit()


def save_classification(prediction: dict, user_email: str = "guest") -> int:
    """Save a prediction result (including anomaly analysis) to the local SQLite DB. Returns inserted row ID."""
    anomaly = prediction.get("anomaly_analysis", {})
    with _lock:
        with get_connection() as conn:
            cur = conn.execute("""
                INSERT INTO classified_flows
                    (flow_id, predicted_class, confidence, confidence_percentage,
                     review_status, anomaly_score, risk_level, anomaly_verdict, anomaly_flags,
                     top_signals, engineered_features, raw_metadata, latency_ms,
                     payload_bytes_opened, user_email)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                prediction.get("flow_id", "FL-UNKNOWN"),
                prediction.get("predicted_class", "Unknown"),
                prediction.get("confidence", 0.0),
                prediction.get("confidence_percentage", 0.0),
                prediction.get("review_status", "Pending"),
                anomaly.get("anomaly_score", 0),
                anomaly.get("risk_level", "Low Risk (Normal Baseline)"),
                anomaly.get("verdict", "Normal / Benign"),
                json.dumps(anomaly.get("detected_flags", [])),
                json.dumps(prediction.get("top_signals", [])),
                json.dumps(prediction.get("engineered_features", {})),
                json.dumps(prediction.get("raw_metadata", {})),
                prediction.get("latency_ms", 0.0),
                prediction.get("payload_bytes_opened", 0),
                user_email,
            ))
            conn.commit()
            row_id = cur.lastrowid

    # Try Supabase sync in background (fire-and-forget)
    threading.Thread(target=_sync_to_supabase, args=(prediction, user_email), daemon=True).start()
    return row_id


def delete_classification(row_id: int) -> bool:
    """Delete a single classification record by ID."""
    with _lock:
        with get_connection() as conn:
            cur = conn.execute("DELETE FROM classified_flows WHERE id = ?", (row_id,))
            conn.commit()
            return cur.rowcount > 0


def clear_all_classifications() -> int:
    """Delete all classification records from the store. Returns count of deleted rows."""
    with _lock:
        with get_connection() as conn:
            cur = conn.execute("DELETE FROM classified_flows")
            conn.commit()
            return cur.rowcount


def get_all_classifications(limit: int = 100) -> list:
    """Fetch recent classifications from local DB."""
    with get_connection() as conn:
        rows = conn.execute("""
            SELECT * FROM classified_flows
            ORDER BY id DESC LIMIT ?
        """, (limit,)).fetchall()
        return [dict(r) for r in rows]


def get_classification_stats() -> dict:
    """Summary statistics for the dashboard."""
    with get_connection() as conn:
        total = conn.execute("SELECT COUNT(*) FROM classified_flows").fetchone()[0]
        by_class = conn.execute("""
            SELECT predicted_class, COUNT(*) as count
            FROM classified_flows
            GROUP BY predicted_class
            ORDER BY count DESC
        """).fetchall()
        avg_conf = conn.execute(
            "SELECT AVG(confidence_percentage) FROM classified_flows"
        ).fetchone()[0]
        needs_review = conn.execute(
            "SELECT COUNT(*) FROM classified_flows WHERE review_status='Needs Review'"
        ).fetchone()[0]
        suspicious_count = conn.execute(
            "SELECT COUNT(*) FROM classified_flows WHERE anomaly_score >= 30"
        ).fetchone()[0]

    return {
        "total_classified": total,
        "avg_confidence_pct": round(avg_conf or 0, 2),
        "needs_review_count": needs_review,
        "suspicious_count": suspicious_count,
        "by_class": [{"class": r[0], "count": r[1]} for r in by_class],
    }


def save_user_session(email: str):
    """Log a user login session."""
    with _lock:
        with get_connection() as conn:
            conn.execute(
                "INSERT INTO user_sessions (email, login_time) VALUES (?, ?)",
                (email, time.time())
            )
            conn.commit()


def log_event(event_type: str, message: str):
    """Write a system event log entry."""
    with _lock:
        with get_connection() as conn:
            conn.execute(
                "INSERT INTO system_logs (event_type, message) VALUES (?, ?)",
                (event_type, message)
            )
            conn.commit()


def _sync_to_supabase(prediction: dict, user_email: str):
    """Best-effort Supabase REST API sync (runs in background thread)."""
    try:
        payload = json.dumps({
            "flow_id": prediction.get("flow_id"),
            "predicted_class": prediction.get("predicted_class"),
            "confidence": prediction.get("confidence"),
            "confidence_percentage": prediction.get("confidence_percentage"),
            "review_status": prediction.get("review_status"),
            "top_signals": prediction.get("top_signals", []),
            "user_email": user_email,
        }).encode("utf-8")

        req = urllib.request.Request(
            f"{SUPABASE_URL}/rest/v1/classified_flows",
            data=payload,
            headers={
                "Content-Type": "application/json",
                "apikey": SUPABASE_KEY,
                "Authorization": f"Bearer {SUPABASE_KEY}",
                "Prefer": "return=minimal",
            },
            method="POST"
        )
        with urllib.request.urlopen(req, timeout=5) as resp:
            pass  # Success — synced to Supabase
    except Exception:
        pass  # Silently fail — local DB is the source of truth


# Auto-initialize on import
init_db()
