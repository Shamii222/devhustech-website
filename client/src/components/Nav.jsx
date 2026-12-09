import { useEffect, useRef, useState } from 'react';
import { Link, useRouter } from '../lib/router.jsx';
import { NAV } from '../config/site.js';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';

// Fixed liquid-glass navigation with a water ripple under the pointer.
export default function Nav() {
  const { path } = useRouter();
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  useEffect(() => setOpen(false), [path]);

  const ripple = (e) => {
    if (Math.random() > 0.25 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const nav = navRef.current, r = nav.getBoundingClientRect(), s = document.createElement('span');
    const d = 60 + Math.random() * 60;
    s.className = 'ripple';
    Object.assign(s.style, { width: d + 'px', height: d + 'px', left: e.clientX - r.left + 'px', top: e.clientY - r.top + 'px' });
    nav.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  };
  const isActive = (to) => (to === '/' ? path === '/' : path.startsWith(to));

  return (
    <header className="fixed top-3 md:top-5 inset-x-3 md:inset-x-6 z-50">
      <nav ref={navRef} onPointerMove={ripple} className="glass rounded-full flex items-center justify-between h-16 pl-4 pr-2 md:pl-6" aria-label="Main">
        <Link to="/" className="flex items-center gap-3" aria-label="DevHusTech home">
          <Logo className="w-12 sm:w-14 block" />
          <span className="font-display text-[17px] tracking-tight hidden sm:inline">DevHus<span className="text-mute">Tech</span></span>
        </Link>
        <div className="hidden md:flex items-center gap-1 text-[14px]">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`nav-link${isActive(n.to) ? ' active' : ''}`} aria-current={isActive(n.to) ? 'page' : undefined}>{n.label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />
          <Link to="/quote" className="btn btn-grad btn-primary !h-11 sm:!h-12 !px-4 sm:!px-5 text-[13.5px] sm:text-[14px]">Get a Quote</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} className="md:hidden w-11 h-11 rounded-full grid place-items-center hover:bg-[var(--hover)]" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mnav">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">{open ? <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>
          </button>
        </div>
      </nav>
      {open && (
        <div id="mnav" className="glass rounded-3xl mt-2 p-3 flex flex-col md:hidden route-fade">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className={`nav-link !py-3${isActive(n.to) ? ' active' : ''}`}>{n.label}</Link>
          ))}
          <Link to="/quote" className={`nav-link !py-3${isActive('/quote') ? ' active' : ''}`}>Get a Quote</Link>
        </div>
      )}
    </header>
  );
}
