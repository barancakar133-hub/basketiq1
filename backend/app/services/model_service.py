from __future__ import annotations

import math
from datetime import date
from statistics import mean, pstdev
from typing import Any, Dict, List, Optional, Tuple

from app.services.balldontlie_client import BalldontlieClient, infer_nba_season


def avg(values: List[float]) -> float:
    return mean(values) if values else 0.0


def std_dev(values: List[float], min_std: float = 3.0) -> float:
    if not values or len(values) < 2:
        return min_std
    s = pstdev(values)
    return max(s, min_std)


def normal_cdf(x: float) -> float:
    return 0.5 * (1 + math.erf(x / math.sqrt(2)))


def prob_over(line: float, mu: float, sigma: float) -> float:
    z = (line - mu) / sigma
    return 1 - normal_cdf(z)


def prob_under(line: float, mu: float, sigma: float) -> float:
    z = (line - mu) / sigma
    return normal_cdf(z)


def fair_odds(prob: float) -> Optional[float]:
    if prob <= 0:
        return None
    return round(1 / prob, 3)


def round2(x: float) -> float:
    return round(float(x), 2)


def is_home_game_for(team_id: int, game: Dict[str, Any]) -> bool:
    return game["home_team"]["id"] == team_id


def get_team_points_in_game(team_id: int, game: Dict[str, Any]) -> int:
    return game["home_team_score"] if game["home_team"]["id"] == team_id else game["visitor_team_score"]


def get_opponent_points_in_game(team_id: int, game: Dict[str, Any]) -> int:
    return game["visitor_team_score"] if game["home_team"]["id"] == team_id else game["home_team_score"]


def get_team_abbr(team: Dict[str, Any]) -> str:
    return team.get("abbreviation", "").upper()


def build_team_form(team_id: int, games: List[Dict[str, Any]]) -> Dict[str, List[int]]:
    overall = games[:5]
    home_only = [g for g in games if is_home_game_for(team_id, g)][:5]
    away_only = [g for g in games if not is_home_game_for(team_id, g)][:5]
    return {
        "last5_scored": [get_team_points_in_game(team_id, g) for g in overall],
        "last5_allowed": [get_opponent_points_in_game(team_id, g) for g in overall],
        "last5_home_scored": [get_team_points_in_game(team_id, g) for g in home_only],
        "last5_home_allowed": [get_opponent_points_in_game(team_id, g) for g in home_only],
        "last5_away_scored": [get_team_points_in_game(team_id, g) for g in away_only],
        "last5_away_allowed": [get_opponent_points_in_game(team_id, g) for g in away_only],
    }


def ensure_min_samples(team_form: Dict[str, List[int]]) -> None:
    if len(team_form["last5_scored"]) == 0 or len(team_form["last5_allowed"]) == 0:
        raise ValueError("Takım için yeterli son maç verisi bulunamadı.")

    for scored_key, allowed_key in [
        ("last5_home_scored", "last5_home_allowed"),
        ("last5_away_scored", "last5_away_allowed"),
    ]:
        while len(team_form[scored_key]) < 5 and len(team_form["last5_scored"]) > len(team_form[scored_key]):
            idx = len(team_form[scored_key])
            team_form[scored_key].append(team_form["last5_scored"][idx])
            team_form[allowed_key].append(team_form["last5_allowed"][idx])

        while len(team_form[scored_key]) < 5:
            team_form[scored_key].append(team_form["last5_scored"][-1])
            team_form[allowed_key].append(team_form["last5_allowed"][-1])

        team_form[scored_key] = team_form[scored_key][:5]
        team_form[allowed_key] = team_form[allowed_key][:5]


def weighted_expected_points(home_team: Dict[str, List[int]], away_team: Dict[str, List[int]]) -> Tuple[float, float]:
    home_general = (avg(home_team["last5_scored"]) + avg(away_team["last5_allowed"])) / 2
    away_general = (avg(away_team["last5_scored"]) + avg(home_team["last5_allowed"])) / 2

    home_split = (avg(home_team["last5_home_scored"]) + avg(away_team["last5_away_allowed"])) / 2
    away_split = (avg(away_team["last5_away_scored"]) + avg(home_team["last5_home_allowed"])) / 2

    return 0.6 * home_general + 0.4 * home_split, 0.6 * away_general + 0.4 * away_split


def build_match_model(home_team: Dict[str, List[int]], away_team: Dict[str, List[int]]) -> Dict[str, float]:
    expected_home, expected_away = weighted_expected_points(home_team, away_team)
    expected_total = expected_home + expected_away
    expected_margin = expected_home - expected_away

    sigma_home = std_dev(home_team["last5_scored"])
    sigma_away = std_dev(away_team["last5_scored"])

    home_totals = [s + a for s, a in zip(home_team["last5_scored"], home_team["last5_allowed"])]
    away_totals = [s + a for s, a in zip(away_team["last5_scored"], away_team["last5_allowed"])]
    sigma_total = std_dev(home_totals + away_totals, min_std=5.0)

    home_margins = [s - a for s, a in zip(home_team["last5_scored"], home_team["last5_allowed"])]
    away_margins = [s - a for s, a in zip(away_team["last5_scored"], away_team["last5_allowed"])]
    sigma_margin = std_dev(home_margins + away_margins, min_std=4.0)

    home_home_scored = avg(home_team["last5_home_scored"])
    home_home_allowed = avg(home_team["last5_home_allowed"])
    away_away_scored = avg(away_team["last5_away_scored"])
    away_away_allowed = avg(away_team["last5_away_allowed"])

    expected_home_ms = (home_home_scored + away_away_allowed) / 2
    expected_away_ms = (away_away_scored + home_home_allowed) / 2
    expected_margin_ms = expected_home_ms - expected_away_ms

    return {
        "expected_home": round2(expected_home),
        "expected_away": round2(expected_away),
        "expected_total": round2(expected_total),
        "expected_margin": round2(expected_margin),
        "expected_margin_ms": round2(expected_margin_ms),
        "sigma_home": round2(sigma_home),
        "sigma_away": round2(sigma_away),
        "sigma_total": round2(sigma_total),
        "sigma_margin": round2(sigma_margin),
    }


def total_market(expected_total: float, sigma_total: float) -> List[Dict[str, Any]]:
    base = round(expected_total)
    rows: List[Dict[str, Any]] = []
    for line in [base - 1.5, base - 0.5, base + 0.5, base + 1.5, base + 2.5]:
        over = prob_over(line, expected_total, sigma_total)
        under = prob_under(line, expected_total, sigma_total)
        rows.append({
            "line": line,
            "over_pct": round2(over * 100),
            "under_pct": round2(under * 100),
            "over_odds": fair_odds(over),
            "under_odds": fair_odds(under),
        })
    return rows


def handicap_market(expected_margin: float, sigma_margin: float) -> List[Dict[str, Any]]:
    rows: List[Dict[str, Any]] = []
    for h in [-2.5, -3.5, -4.5, -5.5, -6.5]:
        target = abs(h)
        home_cover = prob_over(target, expected_margin, sigma_margin)
        away_cover = 1 - home_cover
        rows.append({
            "home_handicap": h,
            "home_cover_pct": round2(home_cover * 100),
            "away_cover_pct": round2(away_cover * 100),
            "home_odds": fair_odds(home_cover),
            "away_odds": fair_odds(away_cover),
        })
    return rows


def moneyline_market(expected_margin_ms: float, sigma_margin: float) -> Dict[str, Any]:
    ms1 = prob_over(0, expected_margin_ms, sigma_margin)
    ms2 = 1 - ms1
    return {
        "ms1_pct": round2(ms1 * 100),
        "ms2_pct": round2(ms2 * 100),
        "ms1_odds": fair_odds(ms1),
        "ms2_odds": fair_odds(ms2),
    }


def get_today_match_summaries(target_date: Optional[date] = None) -> List[Dict[str, Any]]:
    target_date = target_date or date.today()
    client = BalldontlieClient()
    games = client.fetch_games_for_date(target_date)
    season = infer_nba_season(target_date)

    rows: List[Dict[str, Any]] = []
    for game in games:
        home_team = game["home_team"]
        away_team = game["visitor_team"]
        home_id = int(home_team["id"])
        away_id = int(away_team["id"])

        try:
            home_games = client.fetch_recent_team_games(home_id, target_date, season=season)
            away_games = client.fetch_recent_team_games(away_id, target_date, season=season)
            home_form = build_team_form(home_id, home_games)
            away_form = build_team_form(away_id, away_games)
            ensure_min_samples(home_form)
            ensure_min_samples(away_form)
            model = build_match_model(home_form, away_form)
            rows.append({
                "game_id": str(game["id"]),
                "matchup": f"{get_team_abbr(away_team)} @ {get_team_abbr(home_team)}",
                "status": game.get("status", ""),
                **model,
            })
        except Exception as exc:
            rows.append({
                "game_id": str(game["id"]),
                "matchup": f"{get_team_abbr(away_team)} @ {get_team_abbr(home_team)}",
                "status": game.get("status", ""),
                "error": str(exc),
            })

    return rows


def get_match_detail(game_id: str, target_date: Optional[date] = None) -> Dict[str, Any]:
    target_date = target_date or date.today()
    matches = get_today_match_summaries(target_date=target_date)
    found = next((m for m in matches if m["game_id"] == str(game_id)), None)
    if not found:
        raise ValueError("Maç bulunamadı.")

    if "error" in found:
        return found

    return {
        **found,
        "total_market": total_market(found["expected_total"], found["sigma_total"]),
        "handicap_market": handicap_market(found["expected_margin"], found["sigma_margin"]),
        "moneyline_market": moneyline_market(found["expected_margin_ms"], found["sigma_margin"]),
    }
