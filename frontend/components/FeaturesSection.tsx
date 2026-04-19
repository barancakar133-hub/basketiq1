const features = [
  ['01', 'Form Engine', 'Son 5 genel maç, son 5 iç saha ve son 5 deplasman verisini birlikte işler.'],
  ['02', 'Market Pricing', 'Total, handicap ve moneyline için ayrı model mantığı ve fair odds üretir.'],
  ['03', 'Value Detection', 'Book implied probability ile model probability farkını anında öne çıkarır.'],
  ['04', 'Movement Tracking', 'Açılış ve güncel line farkını kullanıcıya sade şekilde gösterir.'],
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section container">
      <div className="section-top">
        <div>
          <span className="eyebrow">Capabilities</span>
          <h2>Gereksiz özellik değil, çekirdek karar ekranı</h2>
        </div>
      </div>

      <div className="feature-grid">
        {features.map(([idx, title, text]) => (
          <article className="feature-card" key={idx}>
            <div className="feature-index">{idx}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
