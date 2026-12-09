import { useState } from 'react';
import { useApp } from '../lib/app.jsx';
import { MOCK } from '../lib/env.js';
import { DEMO_LOGIN } from '../lib/mock.js';
import { Logo, ThemeToggle } from '../components/ui.jsx';

export default function Login() {
  const { login, go } = useApp();
  const [email, setEmail] = useState(MOCK ? DEMO_LOGIN.email : '');
  const [password, setPassword] = useState(MOCK ? DEMO_LOGIN.password : '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setError('');
    try { await login(email, password); go('/'); } catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return (
    <div className="min-h-screen grid place-items-center p-4 relative overflow-hidden">
      <div className="pointer-events-none absolute -right-[20vw] -top-[10vh] w-[70vw] h-[80vh] rounded-full bg-[radial-gradient(closest-side,rgba(109,92,255,.3),rgba(59,130,246,.1)_55%,transparent)] blur-2xl" />
      <div className="absolute top-4 right-4"><ThemeToggle /></div>
      <form onSubmit={submit} className="card relative w-full max-w-[400px] p-7 sm:p-9 grid gap-5 fade-in">
        <div>
          <Logo className="w-20" />
          <h1 className="font-display text-2xl mt-6 tracking-tight">Admin sign in</h1>
          <p className="text-silver text-[14px] mt-1">Manage services, prices and quote requests for devhustech.com.</p>
        </div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="field"><label htmlFor="pw">Password</label><input id="pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        {error && <p className="text-[14px] text-[#ff8a8a]" role="alert">{error}</p>}
        <button className="btn btn-primary h-11" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        {MOCK && <p className="text-[12.5px] text-mute">Demo: {DEMO_LOGIN.email} / {DEMO_LOGIN.password}</p>}
      </form>
    </div>
  );
}
