import Link from 'next/link';
import { fetchJson } from '../../lib/api';

type TodayResponse = {
  matches: Array<{
    game_id?: string;
    matchup: string;
    status: string;
    expected_total?: number;
    expected_margin?: number;
    error?: string;
  }>;
};

export default async function MatchesPage() {
  const data = await fetchJson<TodayResponse>('/api/matches');

  return (
    <main className="container section">
      <div className="match-hero panel">
        <div>
          <span className="eyebrow">Matches</span>
          <h1 className="match-title">Bugünün maçları</h1>
          <p className="muted">Canlı ve planlanan eşleşmeler, model özetleriyle birlikte.</p>
        </div>
      </div>

      <div className="list">
        {data.matches.map((match) => (
          <div className="panel" key={`${match.game_id}-${match.matchup}`}>
            <div className="panel-head">
              <div>
                <div className="panel-label">Scheduled Match</div>
                <h3>{match.matchup}</h3>
              </div>
              <Link className="btn btn-secondary" href={`/matches/${match.game_id ?? 'featured'}`}>
                Detay
              </Link>
            </div>
            <p className="muted">Status: {match.status}</p>
            {'error' in match && match.error ? (
              <p className="negative">Error: {match.error}</p>
            ) : (
              <div className="score-grid">
                <div className="metric-card">
                  <span>Expected Total</span>
                  <strong>{match.expected_total ?? '-'}</strong>
                </div>
                <div className="metric-card">
                  <span>Expected Margin</span>
                  <strong>{match.expected_margin ?? '-'}</strong>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
