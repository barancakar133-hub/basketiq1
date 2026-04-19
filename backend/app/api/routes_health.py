from datetime import date

from fastapi import APIRouter

from app.core.config import settings

router = APIRouter()


@router.get("/health")
def health():
    return {
        "status": "ok",
        "app_env": settings.app_env,
        "date": date.today().isoformat(),
        "has_balldontlie_key": bool(settings.balldontlie_api_key),
        "has_the_odds_key": bool(settings.the_odds_api_key),
    }
