'use client';

import Link from 'next/link';
import { ExpectedMarginChart, ExpectedTotalChart, ValueEdgeChart } from './Charts';

const expectedTotalData = [
  { label: 'PHI@BOS', expected_total: 222.2 },
  { label: 'PHX@OKC', expected_total: 227.8 },
  { label: 'MIA@NYK', expected_total: 214.4 },
  { label: 'DEN@LAC', expected_total: 228.1 },
];

const expectedMarginData = [
  { label: 'PHI@BOS', expected_margin: 5.4 },
  { label: 'PHX@OKC', expected_margin: 4.4 },
  { label: 'MIA@NYK', expected_margin: 3.1 },
  { label: 'DEN@LAC', expected_margin: 2.2 },
];

const valueEdgeData = [
  { label: 'Over 219.5', value_edge_pct: 6.2 },
  { label: 'BOS -4.5', value_edge_pct: 5.3 },
  { label: 'Under 226.5', value_edge_pct: 4.8 },
  { label: 'OKC ML', value_edge_pct: 3.1 },
];

export default function DashboardSection() {
  return (
    <section id="dashboard" className="section container">
      <div className="section-top">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h2>Gerçek ürün hissi veren ana panel</h2>
        </div>
        <Link className="btn btn-secondary" href="/matches/featured">
          Match detayına git
        </Link>
      </div>

      <div className="dashboard-layout">
        <aside className="sidebar panel">
          <div className="side-brand">BasketIQ</div>
          <a className="side-link active" href="#">Overview</a>
          <a className="side-link" href="#">Matches</a>
          <a className="side-link" href="#">Value Bets</a>
          <a className="side-link" href="#">Odds Movement</a>
          <a className="side-link" href="#">Market Explorer</a>
          <a className="side-link" href="#">Settings</a>
        </aside>

        <div className="dashboard-main">
          <div className="dashboard-kpis">
            <div className="stat-panel">
              <span>Live Games</span>
              <strong>4</strong>
            </div>
            <div className="stat-panel">
              <span>Positive Values</span>
              <strong>17</strong>
            </div>
            <div className="stat-panel">
              <span>Avg Expected Total</span>
              <strong>223.4</strong>
            </div>
            <div className="stat-panel">
              <span>Top Movement</span>
              <strong>1.5 pt</strong>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <div className="panel-label">Live Chart</div>
                  <h3>Expected Total by Game</h3>
                </div>
                <span className="chip">Model</span>
              </div>
              <ExpectedTotalChart data={expectedTotalData} />
            </div>

            <div className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <div className="panel-label">Top Signals</div>
                  <h3>Value Edges</h3>
                </div>
                <span className="chip chip-positive">Positive</span>
              </div>
              <ValueEdgeChart data={valueEdgeData} />
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="panel chart-panel">
              <div className="panel-head">
                <div>
                  <div className="panel-label">Margin View</div>
                  <h3>Expected Margin by Game</h3>
                </div>
                <span className="chip">Spread</span>
              </div>
              <ExpectedMarginChart data={expectedMarginData} />
            </div>

            <div className="panel table-panel">
              <div className="panel-head">
                <div>
                  <div className="panel-label">Ranked Output</div>
                  <h3>Top Value Bets</h3>
                </div>
                <span className="chip">Today</span>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Match</th>
                      <th>Market</th>
                      <th>Selection</th>
                      <th>Book</th>
                      <th>Model</th>
                      <th>Edge</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>PHI @ BOS</td>
                      <td>Total</td>
                      <td>Over 219.5</td>
                      <td>52.4%</td>
                      <td>58.6%</td>
                      <td className="positive">+6.2%</td>
                    </tr>
                    <tr>
                      <td>PHX @ OKC</td>
                      <td>Handicap</td>
                      <td>OKC -3.5</td>
                      <td>51.0%</td>
                      <td>56.4%</td>
                      <td className="positive">+5.4%</td>
                    </tr>
                    <tr>
                      <td>MIA @ NYK</td>
                      <td>Moneyline</td>
                      <td>NYK ML</td>
                      <td>57.1%</td>
                      <td>60.5%</td>
                      <td className="positive">+3.4%</td>
                    </tr>
                    <tr>
                      <td>DEN @ LAC</td>
                      <td>Total</td>
                      <td>Under 228.5</td>
                      <td>51.8%</td>
                      <td>55.0%</td>
                      <td className="positive">+3.2%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
