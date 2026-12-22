import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../lib/settings.jsx';
import { SITE } from '../config/site.js';
import { ASSET } from '../lib/env.js';
import { IgIcon, LiIcon, WaIcon } from './Footer.jsx';

const pad = (n) => String(n).padStart(2, '0');

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Unit({ value, label }) {
  return (
    <div className="cd-unit">
      <span key={value} className="cd-num">{value}</span>
      <span className="mono text-mute">{label}</span>
    </div>
  );
}

const fmtLaunch = (t) => {
  try {
    return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(t)) + ' (PKT)';
  } catch { return new Date(t).toUTCString(); }
};

// Blurs and locks the whole website behind a countdown until the launch time set in the admin dashboard.
export default function LaunchGate() {
  const { settings, locked, now, launchAt, offerLive } = useSettings();
  const [opening, setOpening] = useState(false);
  const wasLocked = useRef(locked);

  // the moment the countdown ends: play the reveal once, then remove the gate
  useEffect(() => {
    if (wasLocked.current && !locked) {
      setOpening(true);
      const t = setTimeout(() => setOpening(false), 1600);
      wasLocked.current = false;
      return () => clearTimeout(t);
    }
    wasLocked.current = locked;
    return undefined;
  }, [locked]);

  useEffect(() => {
    const root = document.getElementById('site-root');
    if (locked) {
      document.documentElement.classList.add('site-locked');
      root?.setAttribute('inert', '');
      root?.setAttribute('aria-hidden', 'true');
    } else {
      document.documentElement.classList.remove('site-locked');
      root?.removeAttribute('inert');
      root?.removeAttribute('aria-hidden');
    }
  }, [locked]);

  if (!locked && !opening) return null;
  const left = parts(launchAt - now);
  const pct = settings.promo.percent;

  return (
    <div className={`launch-gate ${opening ? 'opening' : ''}`} role="dialog" aria-modal="true" aria-label="Website launching soon">
      <div className="launch-inner">
        <img src={ASSET('logo-mark.png')} alt="DevHusTech" className="launch-logo" />
        <p className="mono text-silver mt-6 inline-flex items-center gap-2"><span className="live-dot" />{opening ? 'We are live' : 'Launching soon'}</p>
        <h1 className="font-display text-[34px] sm:text-[52px] leading-[1.05] tracking-tight mt-4 grad-text">{opening ? 'Welcome to DevHusTech' : settings.launch.title}</h1>
        {!opening && settings.launch.message && <p className="text-silver mt-4 max-w-xl mx-auto text-[15.5px] sm:text-[17px] leading-relaxed">{settings.launch.message}</p>}

        {!opening && (
          <>
            <div className="cd-row mt-9" aria-live="off">
              <Unit value={pad(left.d)} label="Days" />
              <span className="cd-sep">:</span>
              <Unit value={pad(left.h)} label="Hours" />
              <span className="cd-sep">:</span>
              <Unit value={pad(left.m)} label="Minutes" />
              <span className="cd-sep">:</span>
              <Unit value={pad(left.s)} label="Seconds" />
            </div>
            <p className="mono text-mute mt-6">Opens {fmtLaunch(launchAt)}</p>
            {offerLive && pct > 0 && (
              <p className="launch-offer mt-6"><span>Opening offer</span><b>{pct}% OFF</b><span>{settings.promo.title}</span></p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={SITE.instagram} target="_blank" rel="noreferrer" className="btn btn-grad btn-primary"><IgIcon size={18} /> Follow for the reveal</a>
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost"><WaIcon size={18} /> WhatsApp</a>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label="LinkedIn"><LiIcon size={18} /></a>
            </div>
            <p className="text-mute text-[13px] mt-6">Questions before we open? <a className="underline hover:text-ink" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </>
        )}
      </div>
    </div>
  );
}
