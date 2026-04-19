from __future__ import annotations

from datetime import date, datetime, timedelta, timezone
from typing import Any, Dict, List, Optional, Tuple

import requests

from app.services.model_service import get_today_match_summaries
from app.services.odds_api_client import TheOddsApiClient
from app.services.value_bet_service import find_matching_odds_event, pick_bookmaker, get_market_outcomes, american_or_decimal_to_decimal


def dt_to_iso_z(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")


def extract_reference_lines(bookmaker: Dict[str, Any], odds_format: str) -> Dict[str, Any]:
    out = {
        "moneyline_home_odds": None,
        "moneyline_away_odds": None,
        "spread_home_line": None,
        "total_over_line": None,
    }

    h2h = get_market_outcomes(bookmaker, "h2h")
    if len(h2h) >= 2:
        out["moneyline_home_odds"] = american_or_decimal_to_decimal(h2h[0].get("price"), odds_format)
        out["moneyline_away_odds"] = american_or_decimal_to_decimal(h2h[1].get("price"), odds_format)

    spreads = get_market_outcomes(bookmaker, "spreads")
    if spreads:
        out["spread_home_line"] = spreads[0].get("point")

    totals = get_market_outcomes(bookmaker, "totals")
    for row in totals:
        if str(row.get("name", "")).lower() == "over":
            out["total_over_line"] = row.get("point")
            break

    return out


def safe_historical_snapshot(odds_client: TheOddsApiClient, snapshot_iso_utc: str) -> Tuple[Optional[List[Dict[str, Any]]], Optional[str], Optional[str]]:
    try:
        payload = odds_client.get_historical_nba_odds(snapshot_iso_utc)
        return payload.get("data", []), payload.get("timestamp"), None
    except requests.HTTPError as exc:
        return None, None, f"historical_http_error: {exc}"
    except Exception as exc:
        return None, None, f"historical_error: {exc}"


def get_odds_movements(target_date: date | None = None, opening_hours: int = 12) -> List[Dict[str, Any]]:
    target_date = target_date or date.today()
    odds_client = TheOddsApiClient()
    current_events = odds_client.get_nba_odds()
    snapshot_dt = datetime.now(timezone.utc) - timedelta(hours=opening_hours)
    historical_events, historical_ts, historical_error = safe_historical_snapshot(odds_client, dt_to_iso_z(snapshot_dt))
    matches = get_today_match_summaries(target_date=target_date)

    rows: List[Dict[str, Any]] = []

    for match in matches:
        if "error" in match:
            continue

        current_event = find_matching_odds_event(match["matchup"], current_events)
        if not current_event:
            rows.append({"matchup": match["matchup"], "movement_status": "current_odds_not_found"})
            continue

        current_book = pick_bookmaker(current_event)
        if not current_book:
            rows.append({"matchup": match["matchup"], "movement_status": "bookmaker_not_found"})
            continue

        current_lines = extract_reference_lines(current_book, odds_client.odds_format)

        if not historical_events:
            rows.append({
                "matchup": match["matchup"],
                "bookmaker": current_book.get("title"),
                "movement_status": "historical_not_available",
                "historical_error": historical_error,
                **current_lines,
            })
            continue

        hist_event = find_matching_odds_event(match["matchup"], historical_events)
        if not hist_event:
            rows.append({
                "matchup": match["matchup"],
                "bookmaker": current_book.get("title"),
                "movement_status": "historical_event_not_found",
                **current_lines,
            })
            continue

        hist_book = pick_bookmaker(hist_event)
        if not hist_book:
            rows.append({
                "matchup": match["matchup"],
                "bookmaker": current_book.get("title"),
                "movement_status": "historical_bookmaker_not_found",
                **current_lines,
            })
            continue

        hist_lines = extract_reference_lines(hist_book, odds_client.odds_format)

        rows.append({
            "matchup": match["matchup"],
            "bookmaker": current_book.get("title"),
            "movement_status": "ok",
            "historical_snapshot_ts": historical_ts,
            "opening_moneyline_home_odds": hist_lines["moneyline_home_odds"],
            "current_moneyline_home_odds": current_lines["moneyline_home_odds"],
            "moneyline_home_move": round((current_lines["moneyline_home_odds"] or 0) - (hist_lines["moneyline_home_odds"] or 0), 3) if hist_lines["moneyline_home_odds"] and current_lines["moneyline_home_odds"] else None,
            "opening_spread_home_line": hist_lines["spread_home_line"],
            "current_spread_home_line": current_lines["spread_home_line"],
            "spread_home_line_move": round((current_lines["spread_home_line"] or 0) - (hist_lines["spread_home_line"] or 0), 2) if hist_lines["spread_home_line"] is not None and current_lines["spread_home_line"] is not None else None,
            "opening_total_over_line": hist_lines["total_over_line"],
            "current_total_over_line": current_lines["total_over_line"],
            "total_line_move": round((current_lines["total_over_line"] or 0) - (hist_lines["total_over_line"] or 0), 2) if hist_lines["total_over_line"] is not None and current_lines["total_over_line"] is not None else None,
        })

    return rows
