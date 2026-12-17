# AI-Usage Log & Build Prompts (`PROMPTS.md`)

## Project Summary
**LifeOS AI** combines features across the 16 reference UI screens into a deployment-safe Next.js frontend (`output: "export"`) and FastAPI backend with built-in safe fallbacks so builds and live deployments do not crash even before external API keys or backend URLs are linked.

## Build Prompts & Key Decisions
1. **Feature Consolidation (`q1`–`q16`):** Combined Focus/Productivity scorecards, weekly productivity charts, daily briefings, calendar/workspace sync badges, document upload + chunk stats, RAG-style Q&A with citations, interactive knowledge graph nodes, conflict/gap resolution, and task/reminder management.
2. **Zero-Error Deployment Architecture:**
   - Configured Next.js with `output: "export"` and `images: { unoptimized: true }` for clean static hosting on Vercel or Netlify.
   - Added `DEFAULT_OVERVIEW` and client-side state fallbacks in `frontend/src/lib/api.ts` so the live URL works immediately on deploy and seamlessly connects to FastAPI when `NEXT_PUBLIC_API_URL` is configured.
   - Configured FastAPI in `backend/app/main.py` with `/api/health` and permissive CORS so Render deploys cleanly on Python 3.11.
