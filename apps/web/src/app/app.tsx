import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import styles from './app.module.css';

type HealthState = 'loading' | 'healthy' | 'unavailable';

async function readHealth(signal: AbortSignal): Promise<HealthState> {
  const response = await fetch('/api/health', { signal });
  if (!response.ok) return 'unavailable';

  const body: unknown = await response.json();
  return typeof body === 'object' &&
    body !== null &&
    'status' in body &&
    body.status === 'ok'
    ? 'healthy'
    : 'unavailable';
}

function HealthPage() {
  const [health, setHealth] = useState<HealthState>('loading');

  useEffect(() => {
    const controller = new AbortController();
    void readHealth(controller.signal)
      .catch((): HealthState => 'unavailable')
      .then((result) => {
        if (!controller.signal.aborted) setHealth(result);
      });
    return () => controller.abort();
  }, []);

  return (
    <main className={styles.main}>
      <h1>System health</h1>
      {health === 'unavailable' ? (
        <p role="alert">API unavailable</p>
      ) : (
        <p role="status">
          {health === 'loading' ? 'Checking API…' : 'Healthy'}
        </p>
      )}
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HealthPage />} />
    </Routes>
  );
}
