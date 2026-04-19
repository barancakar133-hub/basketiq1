from datetime import date

from fastapi import APIRouter, Query

from app.services.value_bet_service import get_top_value_bets

router = APIRouter()


@router.get("/value-bets")
def value_bets(target_date: str | None = Query(default=None), limit: int = Query(default=20, ge=1, le=100)):
    dt = date.fromisoformat(target_date) if target_date else date.today()
    return {"items": get_top_value_bets(target_date=dt, limit=limit)}
