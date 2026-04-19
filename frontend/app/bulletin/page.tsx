import { fetchJson } from '../../lib/api';

type BulletinResponse = {
  date: string;
  featured_matchup: string;
  items: Array<{ title: string; summary: string }>;
};

export default async function BulletinPage() {
  const data = await fetchJson<BulletinResponse>('/api/bulletin/today');

  return (
    <main className="container section">
      <div className="match-hero panel">
        <div>
          <span className="eyebrow">Günün Bülteni</span>
          <h1 className="match-title">{data.date} bülteni</h1>
          <p className="muted">Featured matchup: {data.featured_matchup}</p>
        </div>
      </div>

      <div className="list">
        {data.items.map((item) => (
          <div className="bullet-card" key={item.title}>
            <h3>{item.title}</h3>
            <p className="muted">{item.summary}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
