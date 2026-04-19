import { fetchJson } from '../../../lib/api';
import { ExpectedMarginChart, ExpectedTotalChart } from '../../../components/Charts';

type MatchDetail = {
  game_id?: string;
  matchup?: string;
  status?: string;
  expected_home?: number;
  expected_away?: number;
  expected_total?: number;
  expected_margin?: number;
  expected_margin_ms?: number;
  total_market?: Array<{
    line: number;
    over_pct: number;
    under_pct: number;
    over_odds: number;
    under_odds: number;
  }>;
  handicap_market?: Array<{
    home_handicap: number;
    home_cover_pct: number;
    away_cover_pct: number;
    home_odds: number;
    away_odds: number;
  }>;
  moneyline_market?: {
    ms1_pct: number;
    ms2_pct: number;
    ms1_odds: number;
    ms2_odds: number;
  };
  error?: string;
};

export default async function MatchDetailPage({ params }: { params: { gameId: string } }) {
  const data = await fetchJson<{ game_id: string; detail: MatchDetail }>(`/api/matches/${params.gameId}`);
  const detail = data.detail;

  return (
    <main className="container section">
      <div className="match-hero panel">
        <div>
          <span className="eyebrow">Match Detail</span>
          <h1 className="match-title">{detail.matchup ?? 'Match Detail'}</h1>
          <p className="muted">{detail.status ?? 'Scheduled'} • Featured matchup</p>
        </div>

        <div className="match-hero-actions">
          <span className="chip chip-positive">Top edge +6.2%</span>
          <a className="btn btn-primary" href="#">Track live</a>
        </div>
      </div>

      {'error' in detail && detail.error ? (
        <div className="panel">
          <p className="negative">Error: {detail.error}</p>
        </div>
      ) : (
        <div className="match-layout">
          <section className="match-main">
            <div className="panel">
              <div className="panel-head">
                <div>
                  <div className="panel-label">Model Output</div>
                  <h3>Expected Score Snapshot</h3>
                </div>
              </div>

              <div className="score-grid">
                <div className="metric-card">
                  <span>Expected Home</span>
                  <strong>{detail.expected_home ?? '-'}</strong>
                </div>
                <div className="metric-card">
                  <span>Expected Away</span>
                  <strong>{detail.expected_away ?? '-'}</strong>
                </div>
                <div className="metric-card">
                  <span>Expected Total</span>
                  <strong>{detail.expected_total ?? '-'}</strong>
                </div>
                <div className="metric-card">
                  <span>Expected Margin</span>
                  <strong>{detail.expected_margin ?? '-'}</strong>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="tabs">
                <button className="tab active">Total</button>
                <button className="tab">Handicap</button>
                <button className="tab">Moneyline</button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Selection</th>
                      <th>Model %</th>
                      <th>Fair Odds</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(detail.total_market ?? []).flatMap((row) => ([
                      <tr key={`over-${row.line}`}>
                        <td>Over {row.line}</td>
                        <td>{row.over_pct}%</td>
                        <td>{row.over_odds}</td>
                      </tr>,
                      <tr key={`under-${row.line}`}>
                        <td>Under {row.line}</td>
                        <td>{row.under_pct}%</td>
                        <td>{row.under_odds}</td>
                      </tr>,
                    ]))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="dashboard-grid">
              <div className="panel chart-panel inner">
                <div className="panel-head">
                  <div>
                    <div className="panel-label">Movement</div>
                    <h3>Expected Total Visual</h3>
                  </div>
                </div>
                <ExpectedTotalChart
                  data={[
                    { label: detail.matchup ?? 'Game', expected_total: detail.expected_total ?? 0 },
                  ]}
                />
              </div>

              <div className="panel chart-panel inner">
                <div className="panel-head">
                  <div>
                    <div className="panel-label">Spread View</div>
                    <h3>Expected Margin Visual</h3>
                  </div>
                </div>
                <ExpectedMarginChart
                  data={[
                    { label: detail.matchup ?? 'Game', expected_margin: detail.expected_margin ?? 0 },
                  ]}
                />
              </div>
            </div>
          </section>

          <aside className="match-side">
            <div className="panel">
              <div className="panel-label">Top Signal</div>
              <h3>Best Bet</h3>
              <div className="best-bet-box">
                <strong>{detail.total_market?.[0] ? `Over ${detail.total_market[0].line}` : 'No signal'}</strong>
                <p className="muted">
                  {detail.total_market?.[0]
                    ? `Model: ${detail.total_market[0].over_pct}% • Fair odds: ${detail.total_market[0].over_odds}`
                    : 'Market data unavailable'}
                </p>
                <a className="btn btn-primary" href="#">Add to watchlist</a>
              </div>
            </div>

            <div className="panel">
              <div className="panel-label">Context</div>
              <h3>Quick Notes</h3>
              <ul className="notes-list">
                <li>İç saha ve deplasman split modeli toplam sayıyı birlikte etkiliyor.</li>
                <li>Maç detay ekranı gerçek API çıktısıyla besleniyor.</li>
                <li>Chart alanları artık gerçek Recharts bileşenleriyle çalışıyor.</li>
              </ul>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
