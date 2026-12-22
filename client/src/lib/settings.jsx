import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { API_URL, MOCK } from './env.js';
import { loadDemo } from './demoStore.js';

// Website-wide switches set in the admin dashboard: launch countdown lock, discount offer + pop-up, decorations.
// Until the API answers, the defaults below apply, so the site is never shown unlocked by accident.
export const DEFAULT_SETTINGS = {
  launch: {
    enabled: true,
    at: '2026-12-24T19:00:00.000Z', // 25 Dec 2026, 12:00 AM Pakistan time
    title: 'Something big is opening',
    message: 'A new web studio for websites of every level, with our biggest offer ever.',
  },
  promo: { active: false, percent: 0, applyTo: 'all', serviceIds: [], popup: false, title: 'New Year launch offer', text: '', cta: 'See the offers', endsAt: null },
  decor: { christmas: false, snow: true, lights: true, banner: '' },
  preview: false,
};

// Preview (lock bypass) only for the page opened with ?preview=KEY. It is kept in memory, not in browser storage,
// so a reload or a normal visit always shows the countdown again.
const PREVIEW = (() => {
  try {
    sessionStorage.removeItem('dht-preview'); // older builds remembered the preview for the whole tab
    const q = new URLSearchParams(window.location.search);
    const fromHash = new URLSearchParams((window.location.hash.split('?')[1]) || '');
    return q.get('preview') || fromHash.get('preview') || '';
  } catch { return ''; }
})();
const previewParam = () => PREVIEW;

const merge = (s = {}) => ({
  ...DEFAULT_SETTINGS,
  ...s,
  launch: { ...DEFAULT_SETTINGS.launch, ...(s.launch || {}) },
  promo: { ...DEFAULT_SETTINGS.promo, ...(s.promo || {}) },
  decor: { ...DEFAULT_SETTINGS.decor, ...(s.decor || {}) },
});

async function fetchSettings() {
  if (MOCK) {
    const d = loadDemo();
    const key = previewParam();
    const s = d.settings || {};
    return merge({ ...s, preview: !!key && key === s.launch?.previewKey, serverTime: new Date().toISOString() });
  }
  const key = previewParam();
  const res = await fetch(`${API_URL}/api/settings${key ? `?preview=${encodeURIComponent(key)}` : ''}`);
  if (!res.ok) throw new Error('settings unavailable');
  const { settings } = await res.json();
  return merge(settings);
}

// The admin sets the launch as a wall-clock time (e.g. 25 Dec, 12:00 AM). Every visitor gets that same wall-clock
// time in their own time zone, so the site opens at midnight in each country, not at one global instant.
const ADMIN_TZ = 'Asia/Karachi';
function localLaunch(iso) {
  const abs = new Date(iso).getTime();
  try {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: ADMIN_TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const p = Object.fromEntries(f.formatToParts(new Date(abs)).map((x) => [x.type, x.value]));
    const t = new Date(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute).getTime();
    return Number.isFinite(t) ? t : abs;
  } catch { return abs; }
}

const Ctx = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [ready, setReady] = useState(false);
  const [offset, setOffset] = useState(0); // server clock − this device's clock, so a wrong phone clock can't skip the countdown
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let live = true;
    const load = () => fetchSettings()
      .then((s) => {
        if (!live) return;
        setSettings(s);
        if (s.serverTime) setOffset(new Date(s.serverTime).getTime() - Date.now());
      })
      .catch(() => {})
      .finally(() => live && setReady(true));
    load();
    const poll = setInterval(load, 30000); // pick up admin changes (lock on/off, offer) without a reload
    const onFocus = () => document.visibilityState !== 'hidden' && load();
    const onStorage = () => MOCK && load();
    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onFocus);
    return () => { live = false; clearInterval(poll); window.removeEventListener('focus', onFocus); window.removeEventListener('storage', onStorage); document.removeEventListener('visibilitychange', onFocus); };
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const value = useMemo(() => {
    const t = now + offset;
    const launchAt = localLaunch(settings.launch.at);
    const locked = !!settings.launch.enabled && !settings.preview && Number.isFinite(launchAt) && t < launchAt;
    const p = settings.promo;
    const ended = p.endsAt && t > new Date(p.endsAt).getTime();
    const offerLive = !!p.active && Number(p.percent) > 0 && !ended;
    const discountFor = (service) => {
      if (!offerLive || !service) return 0;
      if (p.applyTo === 'selected' && !(p.serviceIds || []).includes(String(service.id))) return 0;
      return Number(p.percent);
    };
    return { settings, ready, now: t, launchAt, locked, offerLive, discountFor };
  }, [settings, ready, now, offset]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSettings = () => useContext(Ctx);
