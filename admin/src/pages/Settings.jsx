import { useState } from 'react';
import { api } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { API_URL, MOCK, SITE_URL } from '../lib/env.js';
import { resetDemo } from '../lib/mock.js';

export default function Settings() {
  const { admin, toast } = useApp();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (form.newPassword.length < 8) return toast('New password must be at least 8 characters', 'bad');
    if (form.newPassword !== form.confirm) return toast('The new passwords do not match', 'bad');
    setBusy(true);
    try { await api('PUT', '/auth/password', form); toast('Password updated'); setForm({ currentPassword: '', newPassword: '', confirm: '' }); }
    catch (err) { toast(err.message, 'bad'); } finally { setBusy(false); }
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <div className="fade-in max-w-2xl">
      <p className="mono text-mute">Settings</p>
      <h1 className="font-display text-3xl tracking-tight mt-2">Account</h1>
      <div className="card p-6 mt-8 grid gap-1 text-[14.5px]">
        <p><span className="text-mute">Signed in as</span> {admin?.email}</p>
        <p><span className="text-mute">API</span> {MOCK ? 'Demo mode (no server)' : API_URL || 'same domain /api'}</p>
        {SITE_URL && <p><span className="text-mute">Website</span> <a className="underline" href={SITE_URL} target="_blank" rel="noreferrer">{SITE_URL}</a></p>}
      </div>
      <form onSubmit={submit} className="card p-6 mt-4 grid gap-4">
        <h2 className="font-display text-lg">Change password</h2>
        <div className="field"><label htmlFor="cp">Current password</label><input id="cp" type="password" autoComplete="current-password" value={form.currentPassword} onChange={set('currentPassword')} required /></div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="field"><label htmlFor="np">New password</label><input id="np" type="password" autoComplete="new-password" value={form.newPassword} onChange={set('newPassword')} required /></div>
          <div className="field"><label htmlFor="np2">Repeat new password</label><input id="np2" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} required /></div>
        </div>
        <button className="btn btn-primary justify-self-start" disabled={busy}>{busy ? 'Saving…' : 'Update password'}</button>
      </form>
      {MOCK && (
        <div className="card p-6 mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14.5px] text-silver">Reset the demo data to the starting services and sample requests.</p>
          <button className="btn btn-ghost" onClick={() => { resetDemo(); toast('Demo data reset'); }}>Reset demo</button>
        </div>
      )}
    </div>
  );
}
