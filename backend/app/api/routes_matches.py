from datetime import date

from fastapi import APIRouter, HTTPException, Query

from app.services.model_service import get_match_detail, get_today_match_summaries

router = APIRouter()


@router.get("/today")
def get_today(target_date: str | None = Query(default=None)):
    dt = date.fromisoformat(target_date) if target_date else date.today()
    return {"matches": get_today_match_summaries(target_date=dt)}


@router.get("/matches")
def get_matches(target_date: str | None = Query(default=None)):
    dt = date.fromisoformat(target_date) if target_date else date.today()
    return {"matches": get_today_match_summaries(target_date=dt)}


@router.get("/matches/{game_id}")
def get_match_detail_route(game_id: str, target_date: str | None = Query(default=None)):
    try:
        dt = date.fromisoformat(target_date) if target_date else date.today()
        return {"game_id": game_id, "detail": get_match_detail(game_id, target_date=dt)}
    except Exception as exc:
        raise HTTPException(status_code=404, detail=str(exc))
