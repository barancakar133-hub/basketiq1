import { fetchJson } from '../../lib/api';

type MovementResponse = {
  items: Array<{
    matchup: string;
    bookmaker?: string;
    movement_status: string;
    spread_home_line_move?: number;
    total_line_move?: number;
    historical_error?: string;
  }>;
};

export default async function OddsMovementPage() {
  const data = await fetchJson<MovementResponse>('/api/odds-movement');

  return (
    <main className="container section">
      <div className="match-hero panel">
        <div>
          <span className="eyebrow">Odds Movement</span>
          <h1 className="match-title">Açılıştan bu yana line hareketi</h1>
          <p className="muted">Historical erişim varsa açılış snapshot’ı ile güncel line farkı gösterilir.</p>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-head">
          <div>
            <div className="panel-label">Movement Table</div>
            <h3>Odds Movement</h3>
          </div>
          <span className="chip">Historical</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Match</th>
                <th>Bookmaker</th>
                <th>Status</th>
                <th>Spread Move</th>
                <th>Total Move</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, idx) => (
                <tr key={`${item.matchup}-${idx}`}>
                  <td>{item.matchup}</td>
                  <td>{item.bookmaker ?? '-'}</td>
                  <td className={item.movement_status === 'ok' ? 'positive' : 'negative'}>
                    {item.movement_status}
                  </td>
                  <td>{item.spread_home_line_move ?? '-'}</td>
                  <td>{item.total_line_move ?? '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
