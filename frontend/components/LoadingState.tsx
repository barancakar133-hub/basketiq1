export default function LoadingState({ label = 'Yükleniyor...' }: { label?: string }) {
  return (
    <div className="panel state-box">
      <div>
        <div className="spinner" />
        <div className="muted">{label}</div>
      </div>
    </div>
  );
}
