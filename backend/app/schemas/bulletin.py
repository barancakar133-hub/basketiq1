from pydantic import BaseModel
from typing import List


class BulletinItem(BaseModel):
    title: str
    summary: str


class DailyBulletin(BaseModel):
    date: str
    featured_matchup: str
    items: List[BulletinItem]
