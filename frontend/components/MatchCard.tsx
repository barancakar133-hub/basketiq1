export default function MatchCard({ matchup, total, margin }: { matchup: string; total?: number; margin?: number }) {
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12}}>
        <strong>{matchup}</strong>
        <span className="pill">Scheduled</span>
      </div>
      <div className="muted">Expected Total: {total ?? '-'}</div>
      <div className="muted">Expected Margin: {margin ?? '-'}</div>
    </div>
  );
}
