import LoadingState from '../../../components/LoadingState';

export default function Loading() {
  return (
    <main className="container section">
      <LoadingState label="Maç detayı yükleniyor..." />
    </main>
  );
}
