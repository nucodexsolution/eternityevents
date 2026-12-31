from __future__ import annotations

import json
import re
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from models import EnquiryCreate, EnquiryRecord

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"

app = FastAPI(
    title="Eternity Events Nashik API",
    description="Backend API for Eternity Events website: enquiries, link-driven reels/videos, portfolio, services, testimonials, and blog.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://eternityevents.in",
        "https://www.eternityevents.in",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _read_json(filename: str) -> Any:
    path = DATA_DIR / filename
    if not path.exists():
        raise HTTPException(status_code=404, detail=f"Data file {filename} not found")
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


def _write_json(filename: str, payload: Any) -> None:
    path = DATA_DIR / filename
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)


def normalize_video_embed(url: str, platform: str) -> str:
    """Convert raw Instagram Reel/Post or YouTube URLs into embeddable URLs."""
    if not url:
        return ""
    if platform == "instagram" or "instagram.com" in url:
        match = re.search(r"instagram\.com/(?:reel|p)/([A-Za-z0-9_-]+)", url)
        if match:
            return f"https://www.instagram.com/reel/{match.group(1)}/embed/captioned/"
    if platform == "youtube" or "youtube.com" in url or "youtu.be" in url:
        yt_match = re.search(r"(?:v=|youtu\.be/|shorts/)([A-Za-z0-9_-]{11})", url)
        if yt_match:
            return f"https://www.youtube.com/embed/{yt_match.group(1)}?autoplay=1&rel=0"
    return ""


@app.get("/api/health")
def health_check() -> Dict[str, str]:
    return {"status": "ok", "service": "eternity-events-api"}


@app.get("/api/site-settings")
def get_site_settings() -> Dict[str, Any]:
    return _read_json("site_settings.json")


@app.get("/api/reels")
def get_reels(category: str | None = None) -> Dict[str, Any]:
    data = _read_json("reels.json")
    featured = data.get("featured_video", {})
    if featured.get("url") and not featured.get("embed_url"):
        featured["embed_url"] = normalize_video_embed(
            featured["url"], featured.get("platform", "youtube")
        )

    reels = data.get("reels", [])
    for item in reels:
        if item.get("url") and not item.get("embed_url"):
            item["embed_url"] = normalize_video_embed(
                item["url"], item.get("platform", "instagram")
            )

    if category and category.lower() != "all":
        reels = [r for r in reels if r.get("category", "").lower() == category.lower()]

    return {"featured_video": featured, "reels": reels}


@app.post("/api/enquiries", response_model=EnquiryRecord, status_code=201)
def create_enquiry(payload: EnquiryCreate) -> EnquiryRecord:
    if not payload.consent:
        raise HTTPException(status_code=400, detail="Consent is required to submit an enquiry.")

    enquiries: List[Dict[str, Any]] = _read_json("enquiries.json")
    record = EnquiryRecord(
        **payload.model_dump(),
        id=f"ENQ-{uuid.uuid4().hex[:8].upper()}",
        status="New",
        created_at=datetime.now(timezone.utc).isoformat(),
    )
    enquiries.insert(0, record.model_dump())
    _write_json("enquiries.json", enquiries)
    return record


@app.get("/api/enquiries")
def list_enquiries() -> List[Dict[str, Any]]:
    return _read_json("enquiries.json")
