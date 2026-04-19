CREATE TABLE IF NOT EXISTS games (
    id SERIAL PRIMARY KEY,
    external_game_id VARCHAR(64) UNIQUE NOT NULL,
    game_date DATE NOT NULL,
    home_team VARCHAR(128) NOT NULL,
    away_team VARCHAR(128) NOT NULL,
    home_team_abbr VARCHAR(16) NOT NULL,
    away_team_abbr VARCHAR(16) NOT NULL,
    status VARCHAR(64),
    season INTEGER,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS model_outputs (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    expected_home NUMERIC(8,2),
    expected_away NUMERIC(8,2),
    expected_total NUMERIC(8,2),
    expected_margin NUMERIC(8,2),
    expected_margin_ms NUMERIC(8,2),
    sigma_home NUMERIC(8,2),
    sigma_away NUMERIC(8,2),
    sigma_total NUMERIC(8,2),
    sigma_margin NUMERIC(8,2),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS market_probs (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    market_type VARCHAR(32) NOT NULL,
    selection VARCHAR(128) NOT NULL,
    line NUMERIC(8,2),
    model_prob NUMERIC(8,4),
    fair_odds NUMERIC(8,3),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS odds_snapshots (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    bookmaker VARCHAR(64),
    market_type VARCHAR(32) NOT NULL,
    selection VARCHAR(128) NOT NULL,
    line NUMERIC(8,2),
    odds_decimal NUMERIC(8,3),
    implied_prob NUMERIC(8,4),
    snapshot_time TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS value_bets (
    id SERIAL PRIMARY KEY,
    game_id INTEGER REFERENCES games(id) ON DELETE CASCADE,
    bookmaker VARCHAR(64),
    market_type VARCHAR(32) NOT NULL,
    selection VARCHAR(128) NOT NULL,
    line NUMERIC(8,2),
    book_odds_decimal NUMERIC(8,3),
    implied_prob NUMERIC(8,4),
    model_prob NUMERIC(8,4),
    fair_odds_model NUMERIC(8,3),
    value_edge NUMERIC(8,4),
    snapshot_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
