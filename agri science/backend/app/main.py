"""
CipherScope — Main FastAPI Web & ML Application Entrypoint
WEBX — Into the Web of Innovation 2026 | TEAM TITANS | WEB-053 | Problem No. 35
"""

import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from backend.app.routes import health, predict, what_if, batch, evaluation, samples

app = FastAPI(
    title="CipherScope API",
    description="Encrypted Traffic Classification Engine — Privacy-First Zero Payload Inspection",
    version="1.0.0"
)

# Enable CORS for competition demo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API Routers
app.include_router(health.router, tags=["Health"])
app.include_router(predict.router, tags=["Classification"])
app.include_router(what_if.router, tags=["What-If Lab"])
app.include_router(batch.router, tags=["Batch Classification"])
app.include_router(evaluation.router, tags=["Evaluation"])
app.include_router(samples.router, tags=["Samples"])

# Mount static files directory if present
static_path = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "static")
if os.path.exists(static_path):
    app.mount("/static", StaticFiles(directory=static_path), name="static")

@app.get("/")
def serve_index():
    index_file = os.path.join(static_path, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {
        "product": "CipherScope",
        "subtitle": "Encrypted Traffic Classification Engine",
        "team": "TEAM TITANS",
        "status": "API Server Online",
        "privacy": "Metadata-Only (Payload Bytes Opened: 0)"
    }
