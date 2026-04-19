from datetime import date

from fastapi import APIRouter, Query

from app.services.odds_movement_service import get_odds_movements

router = APIRouter()


@router.get("/odds-movement")
def odds_movement(target_date: str | None = Query(default=None), opening_hours: int = Query(default=12, ge=1, le=72)):
    dt = date.fromisoformat(target_date) if target_date else date.today()
    return {"items": get_odds_movements(target_date=dt, opening_hours=opening_hours)}
