'use client';

import { useEffect, useState } from 'react';
import { getSession, logout, refreshSession } from '@/lib/api';
import { useRouter } from 'next/navigation';

type SessionResponse = {
  authenticated: boolean;
  user: { id: number; name: string; email: string };
  expires_in: number;
};

export default function DashboardPage() {
  const [session, setSession] = useState<SessionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    getSession()
      .then((payload) => setSession(payload as SessionResponse))
      .catch((sessionError) => {
        setError(sessionError instanceof Error ? sessionError.message : 'Unable to load session');
        router.push('/login');
      });
  }, [router]);

  async function onRefresh() {
    await refreshSession();
    const payload = (await getSession()) as SessionResponse;
    setSession(payload);
  }

  async function onLogout() {
    await logout();
    router.push('/login');
  }

  return (
    <main style={{ maxWidth: 700, margin: '2rem auto' }}>
      <h1>Dashboard (Protected)</h1>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {session && (
        <>
          <p>Welcome, {session.user.name}</p>
          <p>Session expires in: {session.expires_in} seconds</p>
          <button type="button" onClick={onRefresh}>
            Refresh Session
          </button>
          <button type="button" onClick={onLogout} style={{ marginLeft: 12 }}>
            Logout
          </button>
        </>
      )}
    </main>
  );
}
