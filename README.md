# BasketIQ Finalized

Deploy-ready monorepo:

- `frontend/` → Next.js UI
- `backend/` → FastAPI API
- `db/` → SQL schema
- `docker-compose.yml` → local development
- `vercel.json` → frontend deploy hints
- `render.yaml` → backend deploy blueprint
- `railway.json` → backend deploy hint

## Local development

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Production deployment

### Frontend (Vercel)
- Root Directory: `frontend`
- Framework: Next.js
- Env:
  - `NEXT_PUBLIC_API_BASE_URL=https://your-backend-domain.onrender.com`

### Backend (Render / Railway)
- Root Directory: `backend`
- Start command:
```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

Required backend env:
- `APP_ENV=production`
- `BALLDONTLIE_API_KEY=...`
- `THE_ODDS_API_KEY=...`
- `ODDS_REGIONS=us`
- `ODDS_FORMAT=decimal`
- `ODDS_BOOKMAKERS=`
- `CORS_ORIGINS=https://your-frontend-domain.vercel.app`

## Notes
- Historical odds may fail depending on The Odds API plan.
- DB persistence is scaffolded, but current live endpoints still compute mostly in-memory.
- For full production, next step is snapshot scheduler + DB write path.
