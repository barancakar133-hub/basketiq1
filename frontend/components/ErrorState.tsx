export default function ErrorState({ message }: { message: string }) {
  return (
    <div className="panel state-box">
      <div>
        <div className="negative" style={{ fontWeight: 800, marginBottom: 12 }}>Hata</div>
        <div className="muted">{message}</div>
      </div>
    </div>
  );
}
