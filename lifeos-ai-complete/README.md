# LifeOS AI — Complete Deployment-Ready Project

## Quick Start (Local)

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run build
npm run start
```

## Deployment Checklist
1. **Public GitHub Repo:** Push this entire folder to a **Public** GitHub repository.
2. **Backend on Render:** Deploy `backend/` using `render.yaml` (`uvicorn app.main:app --host 0.0.0.0 --port $PORT`) and copy the live backend URL.
3. **Frontend on Vercel / Netlify:** Set `rootDir` to `frontend`, add environment variable `NEXT_PUBLIC_API_URL=<your-render-backend-url>`, build (`npm run build`), and publish `out/` (or let Vercel auto-detect).
4. **AI-Usage Log:** `PROMPTS.md` is included in the repository root.
