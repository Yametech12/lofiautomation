# AI Lofi Platform (Idea + Workspace + SEO)

This is a starter scaffold for an AI-powered lo-fi content generation platform:

## Core systems
1. **Idea System**: generates viral themes, moods, titles, keywords, Suno prompts, and playlist concepts.
2. **Workspace System**: lets users upload playlists/audio, analyze tracks (BPM/energy/mood), detect timestamps (emotional peaks / best shorts moments), and build optimized playlist flows.
3. **SEO System**: generates YouTube-ready titles, descriptions, tags, hashtags.

## Recommended stack
- Frontend: **Next.js**
- Backend: **FastAPI**
- Audio analysis: **librosa**
- AI: **OpenAI API**
- Queue: **Redis**
- Database: **PostgreSQL**
- Hosting: **Vercel**

## Quickstart (local)

### 1) Start services
```bash
docker compose up -d
```

### 2) Backend
```bash
cd backend
python -m venv .venv
. .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python -m uvicorn app.main:app --reload --port 8000
```

### 3) Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

### 4) Test endpoints
Use the backend OpenAPI docs:
- http://localhost:8000/docs

