import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <span className="eyebrow">NBA • Value Betting • Odds Movement • Live Models</span>
        <h1>Canlı oranı, model olasılığını ve value edge’i tek ekranda topla.</h1>
        <p className="hero-text">
          BasketIQ; son 5 maç formu, ev/deplasman ayrımı, market bazlı olasılıklar ve bookmaker
          fiyatlarını aynı akışta işler. Sonuç: sade ama sert çalışan bir bahis analiz paneli.
        </p>

        <div className="hero-actions">
          <Link className="btn btn-primary" href="/#dashboard">
            Dashboard incele
          </Link>
          <Link className="btn btn-secondary" href="/#features">
            Nasıl çalışır
          </Link>
        </div>

        <div className="hero-badges">
          <span>Total Markets</span>
          <span>Handicap Models</span>
          <span>Moneyline Engine</span>
          <span>Value Signals</span>
        </div>
      </div>

      <div className="hero-side">
        <div className="panel featured-panel">
          <div className="panel-head">
            <div>
              <div className="panel-label">Featured Match</div>
              <h3>PHI @ BOS</h3>
            </div>
            <span className="chip chip-positive">+6.2% edge</span>
          </div>

          <div className="score-grid">
            <div className="metric-card">
              <span>Expected Home</span>
              <strong>113.8</strong>
            </div>
            <div className="metric-card">
              <span>Expected Away</span>
              <strong>108.4</strong>
            </div>
            <div className="metric-card">
              <span>Expected Total</span>
              <strong>222.2</strong>
            </div>
            <div className="metric-card">
              <span>Expected Margin</span>
              <strong>+5.4</strong>
            </div>
          </div>

          <div className="mini-table">
            <div className="mini-row mini-head">
              <span>Market</span>
              <span>Book</span>
              <span>Model</span>
              <span>Edge</span>
            </div>
            <div className="mini-row">
              <span>Over 219.5</span>
              <span>52.4%</span>
              <span>58.6%</span>
              <span className="positive">+6.2%</span>
            </div>
            <div className="mini-row">
              <span>BOS -4.5</span>
              <span>50.8%</span>
              <span>56.1%</span>
              <span className="positive">+5.3%</span>
            </div>
            <div className="mini-row">
              <span>BOS ML</span>
              <span>61.5%</span>
              <span>64.7%</span>
              <span className="positive">+3.2%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
