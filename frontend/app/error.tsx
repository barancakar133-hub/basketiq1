'use client';

import ErrorState from '../components/ErrorState';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="container section">
      <ErrorState message={error.message || 'Beklenmeyen bir hata oluştu.'} />
      <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={() => reset()}>
          Tekrar dene
        </button>
      </div>
    </main>
  );
}
