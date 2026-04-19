from pydantic import BaseModel
from typing import Optional


class ValueBet(BaseModel):
    matchup: str
    market: str
    selection: str
    book_odds_decimal: Optional[float] = None
    implied_prob_pct: Optional[float] = None
    model_prob_pct: Optional[float] = None
    value_edge_pct: Optional[float] = None
