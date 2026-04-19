from __future__ import annotations

from datetime import date
from typing import List

from app.schemas.bulletin import DailyBulletin, BulletinItem
from app.services.model_service import get_today_match_summaries


def get_daily_bulletin(target_date: date | None = None) -> DailyBulletin:
    target_date = target_date or date.today()
    matches = get_today_match_summaries(target_date=target_date)

    featured = next((m for m in matches if "error" not in m), None)
    featured_matchup = featured["matchup"] if featured else "No featured matchup"

    items: List[BulletinItem] = []
    if featured:
        items.append(
            BulletinItem(
                title="Günün featured maçı",
                summary=f"{featured_matchup} için model toplam beklentisi {featured['expected_total']} ve fark beklentisi {featured['expected_margin']}.",
            )
        )

    if len(matches) > 1:
        items.append(
            BulletinItem(
                title="Bugünün programı",
                summary=f"Bugün sistemde {len(matches)} maç bulundu. Ana sayfada featured game + remaining slate yerleşimi mantıklı.",
            )
        )

    if not items:
        items.append(
            BulletinItem(
                title="Maç bulunamadı",
                summary="Seçilen tarih için sistem maç bulamadı ya da veri çekilemedi.",
            )
        )

    return DailyBulletin(
        date=target_date.isoformat(),
        featured_matchup=featured_matchup,
        items=items,
    )
