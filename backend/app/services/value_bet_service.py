from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
from typing import Any, Dict, List, Optional

from app.services.model_service import (
    get_match_detail,
    get_today_match_summaries,
    moneyline_market,
    prob_over,
    prob_under,
)
from app.services.odds_api_client import TheOddsApiClient


def normalize_team_name(name: str) -> str:
    return name.lower().replace(".", "").replace("-", " ").replace("  ", " ").strip()


def decimal_from_american(price: float) -> float:
    price = float(price)
    if price > 0:
        return round(1 + price / 100.0, 3)
    return round(1 + 100.0 / abs(price), 3)


def american_or_decimal_to_decimal(price: float, odds_format: str) -> float:
    if price is None:
        return 0.0
    return decimal_from_american(price) if odds_format == "american" else float(price)


def implied_prob_from_decimal(decimal_odds: float) -> float:
    if not decimal_odds or decimal_odds <= 0:
        return 0.0
    return 1.0 / decimal_odds


def find_matching_odds_event(matchup: str, odds_events: List[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    away_abbr, home_abbr = [x.strip() for x in matchup.split("@")]
    away_abbr = away_abbr.strip()
    home_abbr = home_abbr.strip()

    for event in odds_events:
        home_team = event.get("home_team", "")
        away_team = event.get("away_team", "")
        if home_abbr in home_team or away_abbr in away_team:
            return event
    return None


def pick_bookmaker(event: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    bookmakers = event.get("bookmakers", [])
    if not bookmakers:
        return None
    pref = ["pinnacle", "draftkings", "fanduel", "betmgm", "caesars"]
    by_key = {b.get("key"): b for b in bookmakers}
    for key in pref:
        if key in by_key:
            return by_key[key]
    return bookmakers[0]


def get_market_outcomes(bookmaker: Dict[str, Any], market_key: str) -> List[Dict[str, Any]]:
    for market in bookmaker.get("markets", []):
        if market.get("key") == market_key:
            return market.get("outcomes", [])
    return []


def get_top_value_bets(target_date: date | None = None, limit: int = 20) -> List[Dict[str, Any]]:
    target_date = target_date or date.today()
    odds_client = TheOddsApiClient()
    odds_events = odds_client.get_nba_odds()
    matches = get_today_match_summaries(target_date=target_date)
    items: List[Dict[str, Any]] = []

    for match in matches:
        if "error" in match:
            continue

        event = find_matching_odds_event(match["matchup"], odds_events)
        if not event:
            continue

        bookmaker = pick_bookmaker(event)
        if not bookmaker:
            continue

        # moneyline
        for outcome in get_market_outcomes(bookmaker, "h2h"):
            name = outcome.get("name", "")
            price = american_or_decimal_to_decimal(outcome.get("price"), odds_client.odds_format)
            implied = implied_prob_from_decimal(price)
            if match["matchup"].split("@")[1].strip() in name:
                model_prob = moneyline_market(match["expected_margin_ms"], match["sigma_margin"])["ms1_pct"] / 100.0
                selection = name
            else:
                model_prob = moneyline_market(match["expected_margin_ms"], match["sigma_margin"])["ms2_pct"] / 100.0
                selection = name
            items.append({
                "matchup": match["matchup"],
                "market": "MONEYLINE",
                "selection": selection,
                "book_odds_decimal": round(price, 3),
                "implied_prob_pct": round(implied * 100, 2),
                "model_prob_pct": round(model_prob * 100, 2),
                "value_edge_pct": round((model_prob - implied) * 100, 2),
            })

        # totals
        for outcome in get_market_outcomes(bookmaker, "totals"):
            side = str(outcome.get("name", "")).lower()
            point = outcome.get("point")
            if point is None:
                continue
            price = american_or_decimal_to_decimal(outcome.get("price"), odds_client.odds_format)
            implied = implied_prob_from_decimal(price)
            if side == "over":
                model_prob = prob_over(float(point), match["expected_total"], match["sigma_total"])
                selection = f"OVER {point}"
            elif side == "under":
                model_prob = prob_under(float(point), match["expected_total"], match["sigma_total"])
                selection = f"UNDER {point}"
            else:
                continue
            items.append({
                "matchup": match["matchup"],
                "market": "TOTAL",
                "selection": selection,
                "book_odds_decimal": round(price, 3),
                "implied_prob_pct": round(implied * 100, 2),
                "model_prob_pct": round(model_prob * 100, 2),
                "value_edge_pct": round((model_prob - implied) * 100, 2),
            })

    items.sort(key=lambda x: x["value_edge_pct"], reverse=True)
    return items[:limit]
