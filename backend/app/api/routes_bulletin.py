from datetime import date

from fastapi import APIRouter, Query

from app.services.bulletin_service import get_daily_bulletin

router = APIRouter()


@router.get("/bulletin/today")
def today_bulletin(target_date: str | None = Query(default=None)):
    dt = date.fromisoformat(target_date) if target_date else date.today()
    return get_daily_bulletin(target_date=dt)
