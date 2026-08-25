'use client';

import { useState } from 'react';

const colors = {
  bg: '#f5f8fc',
  card: '#ffffff',
  border: '#d7e3f0',
  text: '#1a2b3c',
  muted: '#5b6b7c',
  blue: '#2563eb',
  error: '#dc2626',
  success: '#16a34a',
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
    marginBottom: '8px',
  },
  muted: {
    color: colors.muted,
    fontSize: '13px',
    marginBottom: '20px',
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
  success: {
    color: colors.success,
    fontSize: '13px',
    marginBottom: '14px',
  },
  devBox: {
    marginTop: '16px',
    padding: '12px',
    background: '#f0f4fa',
    borderRadius: '8px',
    fontSize: '12px',
    color: colors.muted,
    wordBreak: 'break-all' as const,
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

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setMessage('');
    setDevToken('');

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a valid email.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Something went wrong.');
        setLoading(false);
        return;
      }

      setMessage(data.message);
      if (data.devToken) setDevToken(data.devToken);
      setLoading(false);
    } catch (err) {
      setError('Could not reach the server.');
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.title}>Reset your password</div>
        <div style={styles.muted}>Enter your email and we'll send you a reset link.</div>
        <form onSubmit={handleSubmit}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
          {error && <div style={styles.error}>{error}</div>}
          {message && <div style={styles.success}>{message}</div>}
          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Sending...' : 'Send reset link'}
          </button>
        </form>

        {devToken && (
          <div style={styles.devBox}>
            <strong>Dev mode</strong> (email sending is mocked for local testing):
            <br />
            <a href={`/reset-password?token=${devToken}`} style={styles.link}>
              Click here to reset your password
            </a>
          </div>
        )}

        <div style={styles.footer}>
          <a href="/login" style={styles.link}>Back to login</a>
        </div>
      </div>
    </div>
  );
}