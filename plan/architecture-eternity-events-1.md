---
goal: Build Eternity Events Nashik luxury editorial website from scratch using Next.js (React/TypeScript/Tailwind CSS) frontend and Python FastAPI backend
version: 1.0
date_created: 2026-12-31
last_updated: 2026-12-31
owner: Eternity Events Engineering
status: 'Completed'
tags: [`architecture`, `feature`, `nextjs`, `fastapi`, `ui-ux`]
---

# Introduction

![Status: Completed](https://img.shields.io/badge/status-Completed-brightgreen)

This plan defines the ground-up architecture and implementation of the **Eternity Events (Nashik)** multi-page editorial website, aligned with `Blueprint/Eternity_Events_Website_Blueprint.pdf`, the 9 reference page designs, and verified business details in `Eternity_Events_Nashik_Profile.md`.

## 1. Requirements & Constraints

- **REQ-001**: Implement a Next.js (App Router, React, TypeScript, Tailwind CSS) frontend in `frontend/` matching the Warm Ivory (`#FAF6F0`), Champagne Gold (`#C8A253`), and Deep Charcoal (`#1A1512`) editorial design system.
- **REQ-002**: Implement a Python FastAPI backend in `backend/` serving `/api/services`, `/api/portfolio`, `/api/reels`, `/api/testimonials`, `/api/blog`, `/api/site-settings`, and `/api/enquiries`.
- **REQ-003**: Load Reel Showcase and Video Showcase items dynamically from link-based configuration (`backend/data/reels.json` and frontend fallback `frontend/src/data/siteData.ts`) so any Instagram Reel or YouTube URL can be added without changing UI code.
- **REQ-004**: Implement all 9 pages: `/`, `/about-us`, `/services`, `/services/[slug]`, `/portfolio`, `/reels`, `/testimonials`, `/blog`, and `/contact`.
- **CON-001**: Use verified business contact details from `Eternity_Events_Nashik_Profile.md` (Jehan Circle Road, Gangapur Road, Nashik; `+91 70306 44067`; `eternityevent7@gmail.com`).
- **CON-002**: Do not publish fixed package prices publicly (per Blueprint Acceptance Criteria).

## 2. Architecture & Tasks

| Task ID | Description | Target Files |
| --- | --- | --- |
| TASK-001 | Scaffold Next.js App Router + TypeScript + Tailwind CSS in `frontend/` and copy approved assets into `frontend/public/images/` | `frontend/package.json`, `frontend/public/images/*` |
| TASK-002 | Create Python FastAPI backend with Pydantic schemas and JSON data stores | `backend/main.py`, `backend/requirements.txt`, `backend/data/*.json` |
| TASK-003 | Configure luxury editorial typography, color tokens, and shared `Navbar`, `Footer`, `EnquiryForm`, `ReelModal` components | `frontend/src/app/layout.tsx`, `frontend/src/app/globals.css`, `frontend/src/components/*` |
| TASK-004 | Build `/`, `/about-us`, `/services`, and `/services/[slug]` pages | `frontend/src/app/page.tsx`, `frontend/src/app/about-us/page.tsx`, `frontend/src/app/services/page.tsx`, `frontend/src/app/services/[slug]/page.tsx` |
| TASK-005 | Build `/portfolio`, `/reels`, `/testimonials`, `/blog`, and `/contact` pages | `frontend/src/app/portfolio/page.tsx`, `frontend/src/app/reels/page.tsx`, `frontend/src/app/testimonials/page.tsx`, `frontend/src/app/blog/page.tsx`, `frontend/src/app/contact/page.tsx` |
| TASK-006 | Run `npm.cmd run build` and verify zero TypeScript/build errors and clean responsive rendering | `frontend/.next` |
