import { useEffect, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { useSettings } from '../lib/settings.jsx';
import { useServices } from '../lib/services.jsx';

const KEY = 'dht-promo-closed';

// Discount pop-up set in the admin dashboard. Visitors can close it; it stays closed for this visit
// unless the admin changes the offer.
export default function PromoPopup() {
  const { settings, locked, offerLive, ready } = useSettings();
  const { services } = useServices();
  const p = settings.promo;
  const version = `${p.percent}|${p.title}|${p.updatedAt || settings.updatedAt || ''}`;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready || locked || !p.popup || !offerLive) { setOpen(false); return undefined; }
    let closed = '';
    try { closed = sessionStorage.getItem(KEY) || ''; } catch { /* ignore */ }
    if (closed === version) return undefined;
    const t = setTimeout(() => setOpen(true), 2200);
    return () => clearTimeout(t);
  }, [ready, locked, p.popup, offerLive, version]);

  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  const close = () => { setOpen(false); try { sessionStorage.setItem(KEY, version); } catch { /* ignore */ } };
  if (!open) return null;

  const names = p.applyTo === 'selected'
    ? services.filter((s) => (p.serviceIds || []).includes(String(s.id))).map((s) => s.title)
    : [];
  const ends = p.endsAt ? new Date(p.endsAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : '';

  return (
    <div className="promo-wrap" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="promo-card" role="dialog" aria-modal="true" aria-label={p.title}>
        <button className="promo-x" onClick={close} aria-label="Close offer">✕</button>
        <p className="mono text-silver inline-flex items-center gap-2"><span className="live-dot" />Limited offer</p>
        <p className="promo-pct">{p.percent}% <span>OFF</span></p>
        <h2 className="font-display text-[24px] sm:text-[28px] tracking-tight leading-tight">{p.title}</h2>
        {p.text && <p className="text-silver mt-3 leading-relaxed">{p.text}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {names.length ? names.map((n) => <span key={n} className="tag">{n}</span>) : <span className="tag">All services</span>}
        </div>
        {ends && <p className="text-mute text-[13px] mt-4">Offer ends {ends}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link to="/services" onClick={close} className="btn btn-grad btn-primary">{p.cta || 'See the offers'} →</Link>
          <Link to="/quote" onClick={close} className="btn btn-ghost">Get a quote</Link>
        </div>
      </div>
    </div>
  );
}
