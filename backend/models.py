from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field


class EnquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=7, max_length=30)
    email: Optional[str] = Field(default="", max_length=150)
    event_type: str = Field(..., min_length=2, max_length=80)
    tentative_date: Optional[str] = Field(default="", max_length=40)
    location: str = Field(..., min_length=2, max_length=150)
    guest_range: Optional[str] = Field(default="", max_length=60)
    message: Optional[str] = Field(default="", max_length=2000)
    consent: bool = Field(default=True)
    source_page: Optional[str] = Field(default="/contact", max_length=120)


class EnquiryRecord(EnquiryCreate):
    id: str
    status: str = "New"
    created_at: str


class ReelItem(BaseModel):
    id: str
    title: str
    category: str
    platform: str  # "instagram" | "youtube"
    url: str
    embed_url: str
    thumbnail: str
    duration: str
    featured: bool = False


class FeaturedVideo(BaseModel):
    title: str
    subtitle: str
    platform: str
    url: str
    embed_url: str
    poster: str
    duration: str


class ReelsPayload(BaseModel):
    featured_video: FeaturedVideo
    reels: List[ReelItem]
