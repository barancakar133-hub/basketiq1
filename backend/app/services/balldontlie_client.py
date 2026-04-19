from __future__ import annotations

from datetime import date, timedelta
from typing import Any, Dict, List, Optional

import requests

from app.core.config import settings

BASE_URL = "https://api.balldontlie.io/v1"
TIMEOUT = 20


def infer_nba_season(dt: date) -> int:
    return dt.year if dt.month >= 10 else dt.year - 1


class BalldontlieClient:
    def __init__(self, api_key: Optional[str] = None) -> None:
        self.api_key = api_key or settings.balldontlie_api_key
        if not self.api_key:
            raise ValueError("BALLDONTLIE_API_KEY bulunamadı.")
        self.session = requests.Session()
        self.session.headers.update({"Authorization": self.api_key})

    def _get(self, path: str, params: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        response = self.session.get(f"{BASE_URL}{path}", params=params or {}, timeout=TIMEOUT)
        response.raise_for_status()
        return response.json()

    def list_games(
        self,
        *,
        game_date: Optional[str] = None,
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
        team_id: Optional[int] = None,
        season: Optional[int] = None,
        per_page: int = 100,
        max_pages: int = 5,
    ) -> List[Dict[str, Any]]:
        cursor = None
        all_games: List[Dict[str, Any]] = []

        for _ in range(max_pages):
            params: Dict[str, Any] = {"per_page": per_page}
            if cursor is not None:
                params["cursor"] = cursor
            if game_date:
                params["dates[]"] = game_date
            if start_date:
                params["start_date"] = start_date
            if end_date:
                params["end_date"] = end_date
            if team_id is not None:
                params["team_ids[]"] = team_id
            if season is not None:
                params["seasons[]"] = season

            payload = self._get("/games", params=params)
            chunk = payload.get("data", [])
            all_games.extend(chunk)

            cursor = payload.get("meta", {}).get("next_cursor")
            if cursor is None or not chunk:
                break

        return all_games

    def fetch_games_for_date(self, target_date: date) -> List[Dict[str, Any]]:
        season = infer_nba_season(target_date)
        return self.list_games(game_date=target_date.isoformat(), season=season, per_page=100, max_pages=2)

    def fetch_recent_team_games(
        self,
        team_id: int,
        target_date: date,
        *,
        season: Optional[int] = None,
        lookback_days: int = 150,
    ) -> List[Dict[str, Any]]:
        start = target_date - timedelta(days=lookback_days)
        games = self.list_games(
            team_id=team_id,
            start_date=start.isoformat(),
            end_date=target_date.isoformat(),
            season=season,
            per_page=100,
            max_pages=5,
        )
        final_games = [g for g in games if "final" in str(g.get("status", "")).lower()]
        final_games.sort(key=lambda g: (g.get("date") or "")[:10], reverse=True)
        return final_games
