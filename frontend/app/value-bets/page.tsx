import { fetchJson } from '../../lib/api';

type ValueResponse = {
  items: Array<{
    matchup: string;
    market: string;
    selection: string;
    book_odds_decimal?: number;
    implied_prob_pct?: number;
    model_prob_pct?: number;
    value_edge_pct?: number;
  }>;
};

export default async function ValueBetsPage() {
  const data = await fetchJson<ValueResponse>('/api/value-bets');

  return (
    <main className="container section">
      <div className="match-hero panel">
        <div>
          <span className="eyebrow">Value Bets</span>
          <h1 className="match-title">Modelin öne çıkardığı seçimler</h1>
          <p className="muted">Book implied probability ile model probability arasındaki farklar.</p>
        </div>
      </div>

      <div className="panel table-panel">
        <div className="panel-head">
          <div>
            <div className="panel-label">Ranked Output</div>
            <h3>Top Value Bets</h3>
          </div>
          <span className="chip">Live</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Match</th>
                <th>Market</th>
                <th>Selection</th>
                <th>Book Odds</th>
                <th>Implied %</th>
                <th>Model %</th>
                <th>Edge %</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={`${item.matchup}-${item.selection}`}>
                  <td>{item.matchup}</td>
                  <td>{item.market}</td>
                  <td>{item.selection}</td>
                  <td>{item.book_odds_decimal ?? '-'}</td>
                  <td>{item.implied_prob_pct ?? '-'}</td>
                  <td>{item.model_prob_pct ?? '-'}</td>
                  <td className={(item.value_edge_pct ?? 0) >= 0 ? 'positive' : 'negative'}>
                    {item.value_edge_pct ?? '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
