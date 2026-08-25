'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const colors = {
  bg: '#f5f8fc',
  card: '#ffffff',
  border: '#d7e3f0',
  text: '#1a2b3c',
  muted: '#5b6b7c',
  blue: '#2563eb',
  error: '#dc2626',
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: colors.bg,
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  card: {
    background: colors.card,
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '420px',
    textAlign: 'center' as const,
  },
  title: {
    color: colors.text,
    fontSize: '24px',
    fontWeight: 700,
    marginBottom: '8px',
  },
  muted: {
    color: colors.muted,
    fontSize: '14px',
    marginBottom: '24px',
  },
  button: {
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    background: colors.blue,
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'pointer',
  },
};

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');

    if (!token) {
      router.push('/login');
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          localStorage.removeItem('access_token');
          router.push('/login');
          return;
        }
        const data = await res.json();
        setUser(data);
        setLoading(false);
      })
      .catch(() => {
        router.push('/login');
      });
  }, [router]);

  function handleLogout() {
    localStorage.removeItem('access_token');
    router.push('/login');
  }

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.title}>Welcome, {user?.name}</div>
        <div style={styles.muted}>{user?.email}</div>
        <button style={styles.button} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}