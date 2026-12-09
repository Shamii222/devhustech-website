import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ASSET } from '../lib/env.js';

export const Logo = ({ className = 'w-12' }) => <img src={ASSET('logo-mark.png')} alt="DevHusTech" className={className} />;

export function Switch({ checked, onChange, label }) {
  return <button type="button" role="switch" aria-checked={!!checked} aria-label={label} className="switch" onClick={() => onChange(!checked)} />;
}

export function ThemeToggle() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'));
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    try { localStorage.setItem('dht-admin-theme', light ? 'light' : 'dark'); } catch { /* ignore */ }
  }, [light]);
  return (
    <button type="button" className="icon-btn" onClick={() => setLight((l) => !l)} aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'} title="Switch theme">
      {light
        ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></svg>
        : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>}
    </button>
  );
}

export function Modal({ title, children, onClose, wide = false, side = false }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[100] flex" style={{ background: 'var(--overlay)' }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title}
        className={side ? 'drawer ml-auto h-full w-full max-w-[760px] bg-bg border-l border-line overflow-y-auto' : `fade-in m-auto card w-[calc(100%-32px)] ${wide ? 'max-w-2xl' : 'max-w-md'} p-6`}>
        {children}
      </div>
    </div>,
    document.body
  );
}

export function Confirm({ title, text, confirmLabel = 'Delete', onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);
  return (
    <Modal title={title} onClose={onClose}>
      <h2 className="font-display text-xl">{title}</h2>
      <p className="text-silver mt-2 text-[15px]">{text}</p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger" disabled={busy} onClick={async () => { setBusy(true); try { await onConfirm(); onClose(); } finally { setBusy(false); } }}>{busy ? 'Working…' : confirmLabel}</button>
      </div>
    </Modal>
  );
}

export const STATUS = {
  new: { label: 'New', cls: 'text-[#8b7dff] border-[#6d5cff]/50 bg-[#6d5cff]/10' },
  contacted: { label: 'Contacted', cls: 'text-[#60a5fa] border-[#3b82f6]/50 bg-[#3b82f6]/10' },
  won: { label: 'Won', cls: 'text-[#22c55e] border-[#22c55e]/50 bg-[#22c55e]/10' },
  closed: { label: 'Closed', cls: 'text-mute border-line' },
};
export const StatusBadge = ({ status }) => <span className={`tag ${STATUS[status]?.cls || ''}`}>{STATUS[status]?.label || status}</span>;

export const BILLING_LABEL = { monthly: 'Per month', 'one-time': 'One time', 'not-sure': 'Not sure yet' };

export const timeAgo = (d) => {
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  if (s < 86400 * 7) return `${Math.floor(s / 86400)} d ago`;
  return new Date(d).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const Empty = ({ children }) => <div className="card p-10 text-center text-silver">{children}</div>;
export const Spinner = () => <div className="py-16 grid place-items-center"><span className="w-6 h-6 rounded-full border-2 border-line border-t-indigo animate-spin" /></div>;
