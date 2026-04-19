from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes_health import router as health_router
from app.api.routes_matches import router as matches_router
from app.api.routes_bulletin import router as bulletin_router
from app.api.routes_value_bets import router as value_bets_router
from app.api.routes_odds import router as odds_router
from app.core.config import settings

app = FastAPI(title="BasketIQ API", version="0.3.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list or ["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router)
app.include_router(matches_router, prefix="/api")
app.include_router(bulletin_router, prefix="/api")
app.include_router(value_bets_router, prefix="/api")
app.include_router(odds_router, prefix="/api")
