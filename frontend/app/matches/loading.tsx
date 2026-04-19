import LoadingState from '../../components/LoadingState';

export default function Loading() {
  return (
    <main className="container section">
      <LoadingState label="Maçlar yükleniyor..." />
    </main>
  );
}
