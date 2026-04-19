export default function KpiCards({ items }: { items: Array<{label: string; value: string | number}> }) {
  return (
    <div className="kpis">
      {items.map((item) => (
        <div className="card kpi" key={item.label}>
          <span className="muted">{item.label}</span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  );
}
