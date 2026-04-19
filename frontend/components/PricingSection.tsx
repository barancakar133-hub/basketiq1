export default function PricingSection() {
  return (
    <section id="pricing" className="section container">
      <div className="section-top">
        <div>
          <span className="eyebrow">Pricing</span>
          <h2>Ürünü katmanlı satmak daha mantıklı</h2>
        </div>
      </div>

      <div className="pricing-grid">
        <div className="price-card panel">
          <h3>Starter</h3>
          <div className="price">₺0</div>
          <p>Demo panel, sınırlı veri görünümü ve temel site akışı.</p>
          <a className="btn btn-secondary" href="#">Başla</a>
        </div>
        <div className="price-card panel featured">
          <span className="chip chip-gold">Most Popular</span>
          <h3>Pro</h3>
          <div className="price">₺4.999<span>/ay</span></div>
          <p>Canlı modeller, value bet, odds movement, export ve filtreler.</p>
          <a className="btn btn-primary" href="#">Talep oluştur</a>
        </div>
        <div className="price-card panel">
          <h3>Enterprise</h3>
          <div className="price">Teklif</div>
          <p>Özel ligler, private data, ekip erişimi ve white-label kurulum.</p>
          <a className="btn btn-secondary" href="#">Görüşelim</a>
        </div>
      </div>
    </section>
  );
}
