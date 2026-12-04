import React, { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';

interface AuthScreenProps {
  onAuthenticated: () => void;
  onViewDemo: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onAuthenticated, onViewDemo }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, ...(mode === 'register' ? { name } : {}) }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'Authentication failed.');
      onAuthenticated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  };

  const chooseMode = (nextMode: 'login' | 'register') => {
    setMode(nextMode);
    setError('');
  };

  return (
    <main className="fn-auth">
      <div className="fn-auth-layout">
        <section className="fn-auth-intro">
          <div className="fn-brand">
            <div className="fn-brand-mark" aria-hidden="true">F</div>
            <div><div className="fn-brand-name">Flip Notes</div><div className="fn-brand-caption">Marketplace research</div></div>
          </div>
          <h1>Make better product decisions from customer feedback.</h1>
          <p>Bring application research, review patterns, and product opportunities into one workspace your team can return to.</p>
          <div className="fn-auth-points">
            <span><Check aria-hidden="true" /> Keep research organized by product and project.</span>
            <span><Check aria-hidden="true" /> Review and compare feedback in one place.</span>
            <span><ShieldCheck aria-hidden="true" /> Your workspace is protected by your account session.</span>
          </div>
        </section>

        <section className="fn-auth-card" aria-labelledby="auth-title">
          <h2 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your workspace'}</h2>
          <p className="fn-auth-card-copy">{mode === 'login' ? 'Sign in to continue your research.' : 'Set up an account to start organizing your research.'}</p>
          <div className="fn-auth-tabs" role="tablist" aria-label="Account access">
            <button type="button" role="tab" aria-selected={mode === 'login'} onClick={() => chooseMode('login')} className="fn-auth-tab">Sign in</button>
            <button type="button" role="tab" aria-selected={mode === 'register'} onClick={() => chooseMode('register')} className="fn-auth-tab">Create account</button>
          </div>
          <form onSubmit={submit} className="fn-form" aria-label={mode === 'login' ? 'Sign in form' : 'Create account form'}>
            {mode === 'register' && (
              <label className="fn-field">
                Full name
                <input required minLength={2} maxLength={100} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
              </label>
            )}
            <label className="fn-field">
              Email address
              <input required type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
            </label>
            <label className="fn-field">
              Password
              <input required type="password" minLength={mode === 'register' ? 12 : 1} maxLength={256} value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} aria-describedby={mode === 'register' ? 'password-help' : undefined} />
              {mode === 'register' && <span id="password-help" className="fn-help">Use at least 12 characters.</span>}
            </label>
            {error && <p role="alert" className="fn-auth-error">{error}</p>}
            <button type="submit" disabled={busy} aria-busy={busy} className="fn-button fn-button-primary" style={{ width: '100%', minHeight: 43, marginTop: 2 }}>
              {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
          <button type="button" onClick={onViewDemo} className="fn-auth-back">Back to public preview</button>
          <p className="fn-auth-foot">Your session is protected by an HttpOnly, same-site cookie.</p>
        </section>
      </div>
    </main>
  );
};
