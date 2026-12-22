import { useState } from 'react';
import { useApp } from '../lib/app.jsx';
import { Logo, ThemeToggle } from './ui.jsx';
import { MOCK, SITE_URL } from '../lib/env.js';

const NAV = [
  { to: '/', label: 'Overview', icon: 'M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z' },
  { to: '/services', label: 'Services', icon: 'M4 6h16v12H4z M4 10h16' },
  { to: '/projects', label: 'Projects', icon: 'M3 5h18v12H3z M8 21h8 M12 17v4 M7 9h5 M7 12h3' },
  { to: '/quotes', label: 'Quote requests', icon: 'M4 5h16v11H8l-4 4z M8 9h8 M8 12h5' },
  { to: '/launch', label: 'Launch & offers', icon: 'M12 3v4 M12 17v4 M3 12h4 M17 12h4 M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M5.6 5.6l2.2 2.2 M16.2 16.2l2.2 2.2' },
  { to: '/settings', label: 'Settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z' },
];

const Icon = ({ d }) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

export default function Layout({ children, newCount = 0 }) {
  const { path, admin, logout } = useApp();
  const [open, setOpen] = useState(false);
  const active = (to) => (to === '/' ? path === '/' : path.startsWith(to));
  const links = (
    <nav className="grid gap-1">
      {NAV.map((n) => (
        <a key={n.to} href={'#' + n.to} onClick={() => setOpen(false)} className={`nav-item${active(n.to) ? ' active' : ''}`}>
          <Icon d={n.icon} /><span className="flex-1">{n.label}</span>
          {n.to === '/quotes' && newCount > 0 && <span className="text-[11px] font-semibold text-white bg-indigo rounded-full px-2 py-0.5">{newCount}</span>}
        </a>
      ))}
    </nav>
  );
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[250px_1fr]">
      {/* sidebar (desktop) */}
      <aside className="hidden lg:flex flex-col gap-8 border-r border-line p-5 sticky top-0 h-screen">
        <a href="#/" className="flex items-center gap-3"><Logo className="w-12" /><span className="font-display text-[15px] leading-tight">DevHusTech<br /><span className="text-mute text-[12px]">Admin dashboard</span></span></a>
        {links}
        <div className="mt-auto grid gap-3">
          {SITE_URL && <a href={SITE_URL} target="_blank" rel="noreferrer" className="nav-item"><Icon d="M14 4h6v6 M20 4l-9 9 M18 14v6H4V6h6" />View website</a>}
          <div className="card p-3 flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl grid place-items-center text-white text-[13px] font-semibold bg-gradient-to-br from-indigo to-blue">{(admin?.name || 'A')[0]}</span>
            <div className="min-w-0 flex-1"><p className="text-[13.5px] truncate">{admin?.name}</p><p className="text-[12px] text-mute truncate">{admin?.email}</p></div>
            <ThemeToggle />
          </div>
          <button className="btn btn-ghost" onClick={logout}>Sign out</button>
        </div>
      </aside>

      {/* top bar (mobile / tablet) */}
      <header className="lg:hidden sticky top-0 z-40 bg-bg/85 backdrop-blur border-b border-line px-4 h-16 flex items-center justify-between">
        <a href="#/" className="flex items-center gap-2.5"><Logo className="w-10" /><span className="font-display text-[15px]">Admin</span></a>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button className="icon-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">{open ? <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>
          </button>
        </div>
      </header>
      {open && (
        <div className="lg:hidden fixed inset-x-0 top-16 z-40 bg-bg border-b border-line p-4 grid gap-3 fade-in">
          {links}
          <button className="btn btn-ghost" onClick={logout}>Sign out</button>
        </div>
      )}

      <main className="min-w-0 px-4 sm:px-6 lg:px-10 py-6 lg:py-10">
        {MOCK && <div className="mb-6 rounded-xl border border-warn/40 bg-warn/10 px-4 py-2.5 text-[13.5px]">Demo mode — changes are saved in this browser and appear on the website preview straight away. Connect the API to manage the live website.</div>}
        {children}
      </main>
    </div>
  );
}
