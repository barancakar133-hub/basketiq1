export default function OverviewSection() {
  return (
    <section id="overview" className="section container">
      <div className="section-top">
        <div>
          <span className="eyebrow">Product Summary</span>
          <h2>Ürün dili net: veri, model, fiyat, edge.</h2>
        </div>
        <p>
          Sitede ana amaç görsel süs değil. Kullanıcı üç sorunun cevabını 5 saniyede görmeli:
          maç ne, model ne diyor, fiyat buna göre değerli mi?
        </p>
      </div>

      <div className="kpi-grid">
        <div className="kpi-box">
          <span>Total Games</span>
          <strong>11</strong>
        </div>
        <div className="kpi-box">
          <span>Odds Matched</span>
          <strong>9</strong>
        </div>
        <div className="kpi-box">
          <span>Top Value Edge</span>
          <strong>6.2%</strong>
        </div>
        <div className="kpi-box">
          <span>Market Coverage</span>
          <strong>3 Markets</strong>
        </div>
      </div>
    </section>
  );
}
