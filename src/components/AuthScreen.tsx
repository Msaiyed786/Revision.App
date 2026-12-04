import { useState } from 'react';
import { APP_NAME, CLASS_NAME, HAS_SUPABASE } from '../config';
import { useAuth } from '../state/auth';

export default function AuthScreen() {
  const a = useAuth();
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setNotice(null);
    if (mode === 'in') await a.signInWithEmail(email, password);
    else {
      const r = await a.signUpWithEmail(email, password, name);
      if (r === 'confirm') setNotice('Check your inbox to confirm your email, then sign in.');
    }
  };

  return (
    <div className="auth">
      <div className="auth-brand">
        <div className="auth-seal" aria-hidden="true">
          <span className="arabic" lang="ar">مُرَاجَعَة</span>
        </div>
        <h1>{APP_NAME}</h1>
        <p>{CLASS_NAME} · December exams</p>
      </div>

      <div className="card auth-card">
        {!HAS_SUPABASE && (
          <p className="note note-gold">
            Supabase isn’t connected yet. Sign-in turns on once <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> are set.
          </p>
        )}

        <button className="btn btn-block oauth" disabled={!HAS_SUPABASE || a.busy} onClick={() => a.signInWithProvider('google')}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="oauth-ic">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.5 5.5 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7z" />
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" />
            <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
            <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z" />
          </svg>
          Continue with Google
        </button>
        <button className="btn btn-block oauth oauth-apple" disabled={!HAS_SUPABASE || a.busy} onClick={() => a.signInWithProvider('apple')}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="oauth-ic">
            <path fill="currentColor" d="M16.4 12.7c0-2.6 2.1-3.8 2.2-3.9a4.8 4.8 0 0 0-3.8-2c-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9a5 5 0 0 0-4.2 2.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5a11 11 0 0 0 1.4-2.9 4.5 4.5 0 0 1-2.6-4.1zM13.9 5.1c.7-.9 1.2-2 1.1-3.1-1 0-2.3.7-3 1.6-.7.8-1.2 1.9-1.1 3 1.2.1 2.3-.6 3-1.5z" />
          </svg>
          Continue with Apple
        </button>

        <div className="or"><span>or use email</span></div>

        <div className="auth-tabs" role="tablist">
          <button role="tab" aria-selected={mode === 'in'} className={mode === 'in' ? 'on' : ''} onClick={() => setMode('in')}>Sign in</button>
          <button role="tab" aria-selected={mode === 'up'} className={mode === 'up' ? 'on' : ''} onClick={() => setMode('up')}>Create account</button>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === 'up' && (
            <label className="field">
              <span>Name shown on the leaderboard</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'in' ? 'current-password' : 'new-password'}
              minLength={6}
              required
            />
          </label>
          {a.error && <p className="note note-red">{a.error}</p>}
          {notice && <p className="note note-emerald">{notice}</p>}
          <button className="btn btn-primary btn-block" type="submit" disabled={!HAS_SUPABASE || a.busy}>
            {a.busy ? 'Please wait…' : mode === 'in' ? 'Sign in' : 'Create account'}
          </button>
        </form>
      </div>

      <div className="auth-alt">
        <button className="btn btn-block" onClick={a.continueAsGuest}>Continue as guest</button>
        <p className="small muted">Guest progress is saved on this device only.</p>
        {!HAS_SUPABASE && (
          <button className="link-btn" onClick={a.startDemo}>Preview as admin (demo, this device only)</button>
        )}
      </div>
    </div>
  );
}
