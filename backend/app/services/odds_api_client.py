from __future__ import annotations

from datetime import datetime
from typing import Any, Dict, List, Optional

import requests

from app.core.config import settings

BASE_URL = "https://api.the-odds-api.com/v4"
TIMEOUT = 20


class TheOddsApiClient:
    def __init__(
        self,
        api_key: Optional[str] = None,
        regions: Optional[str] = None,
        odds_format: Optional[str] = None,
        bookmakers: Optional[str] = None,
    ) -> None:
        self.api_key = api_key or settings.the_odds_api_key
        if not self.api_key:
            raise ValueError("THE_ODDS_API_KEY bulunamadı.")
        self.regions = regions or settings.odds_regions
        self.odds_format = odds_format or settings.odds_format
        self.bookmakers = bookmakers if bookmakers is not None else settings.odds_bookmakers
        self.session = requests.Session()

    def _params(self, extra: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
        params = {
            "apiKey": self.api_key,
            "regions": self.regions,
            "oddsFormat": self.odds_format,
        }
        if self.bookmakers:
            params["bookmakers"] = self.bookmakers
        if extra:
            params.update(extra)
        return params

    def get_nba_odds(self) -> List[Dict[str, Any]]:
        response = self.session.get(
            f"{BASE_URL}/sports/basketball_nba/odds",
            params=self._params({"markets": "h2h,spreads,totals"}),
            timeout=TIMEOUT,
        )
        response.raise_for_status()
        return response.json()

    def get_historical_nba_odds(self, snapshot_iso_utc: str) -> Dict[str, Any]:
        response = self.session.get(
            f"{BASE_URL}/historical/sports/basketball_nba/odds",
            params=self._params({"markets": "h2h,spreads,totals", "date": snapshot_iso_utc}),
            timeout=TIMEOUT,
        )
        response.raise_for_status()
        return response.json()
