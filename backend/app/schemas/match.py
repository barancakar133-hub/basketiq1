from pydantic import BaseModel
from typing import Optional


class MatchSummary(BaseModel):
    matchup: str
    status: str
    expected_home: Optional[float] = None
    expected_away: Optional[float] = None
    expected_total: Optional[float] = None
    expected_margin: Optional[float] = None
