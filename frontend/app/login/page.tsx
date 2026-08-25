'use client';

import { useState } from 'react';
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
    maxWidth: '380px',
  },
  title: {
    color: colors.text,
    fontSize: '24px',
    fontWeight: 700,
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    color: colors.muted,
    fontSize: '13px',
    fontWeight: 600,
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    marginBottom: '18px',
    borderRadius: '8px',
    border: `1px solid ${colors.border}`,
    background: '#ffffff',
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box' as const,
  },
  button: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: 'none',
    background: colors.blue,
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: 600,
    cursor: 'pointer',
  },
  error: {
    color: colors.error,
    fontSize: '13px',
    marginBottom: '14px',
  },
  footer: {
    marginTop: '18px',
    fontSize: '13px',
    color: colors.muted,
    textAlign: 'center' as const,
  },
  link: {
    color: colors.blue,
    fontWeight: 600,
    textDecoration: 'none',
  },
};

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function validate() {
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Enter a valid email.';
    if (!password) return 'Password is required.';
    return '';
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Login failed.');
        setLoading(false);
        return;
      }

      localStorage.setItem('access_token', data.access_token);
      router.push('/');
    } catch (err) {
      setError('Could not reach the server.');
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.title}>Welcome back</div>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />

          {error && <div style={styles.error}>{error}</div>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div style={styles.footer}>
          No account? <a href="/register" style={styles.link}>Register</a>
          {' · '}
          <a href="/forgot-password" style={styles.link}>Forgot password?</a>
        </div>
      </div>
    </div>
  );
}