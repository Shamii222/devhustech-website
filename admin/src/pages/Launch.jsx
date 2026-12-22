import { useEffect, useMemo, useState } from 'react';
import { api, Services } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { SITE_URL } from '../lib/env.js';
import { Confirm, Spinner, Switch } from '../components/ui.jsx';

// The launch is one moment for the whole world. The admin types it in a chosen time zone; we store UTC.
export const ZONES = [
  ['Africa/Johannesburg', 'South Africa (SAST, UTC+2)'],
  ['Asia/Karachi', 'Pakistan (PKT, UTC+5)'],
  ['Asia/Dubai', 'UAE (GST, UTC+4)'],
  ['Asia/Riyadh', 'Saudi Arabia (UTC+3)'],
  ['Europe/London', 'United Kingdom (GMT)'],
  ['Europe/Berlin', 'Central Europe (CET)'],
  ['America/New_York', 'US East (ET)'],
  ['America/Los_Angeles', 'US West (PT)'],
  ['Australia/Sydney', 'Australia East (AET)'],
  ['UTC', 'UTC'],
];
const partsIn = (ms, tz) => {
  const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  return Object.fromEntries(f.formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
};
const offsetOf = (ms, tz) => { const p = partsIn(ms, tz); return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - Math.floor(ms / 60000) * 60000; };
// UTC ISO -> "YYYY-MM-DDTHH:mm" as a wall clock in tz
const toZoned = (iso, tz) => {
  if (!iso) return '';
  const ms = new Date(iso).getTime();
  if (Number.isNaN(ms)) return '';
  try { const p = partsIn(ms, tz); return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`; } catch { return ''; }
};
// "YYYY-MM-DDTHH:mm" wall clock in tz -> UTC ISO
const fromZoned = (v, tz) => {
  if (!v) return null;
  const [d, t] = v.split('T'); const [y, mo, da] = d.split('-').map(Number); const [h, mi] = t.split(':').map(Number);
  const guess = Date.UTC(y, mo - 1, da, h, mi);
  try { let ms = guess - offsetOf(guess, tz); ms = guess - offsetOf(ms, tz); return new Date(ms).toISOString(); } catch { return new Date(guess).toISOString(); }
};
// Offer end time: admin's own clock.
const toLocal = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};
const fromLocal = (v) => (v ? new Date(v).toISOString() : null);
const fmtIn = (iso, tz) => { try { return new Date(iso).toLocaleString('en-GB', { timeZone: tz, dateStyle: 'medium', timeStyle: 'short' }); } catch { return ''; } };

function left(ms) {
  if (ms <= 0) return 'Website is open';
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return `Opens in ${d}d ${h}h ${m}m`;
}

function Row({ title, hint, children }) {
  return (
    <label className="flex items-center justify-between gap-4 py-1">
      <span><span className="block text-[14.5px]">{title}</span>{hint && <span className="block text-[12.5px] text-mute mt-0.5">{hint}</span>}</span>
      {children}
    </label>
  );
}

function Card({ title, badge, children, note }) {
  return (
    <section className="card p-5 sm:p-6 grid gap-5">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <h2 className="font-display text-[19px]">{title}</h2>
        {badge}
      </div>
      {children}
      {note && <p className="text-[12.5px] text-mute">{note}</p>}
    </section>
  );
}

const On = ({ on, yes = 'On', no = 'Off' }) => (
  <span className={`tag ${on ? '!border-[#22c55e]/50 !text-[#22c55e]' : ''}`}>{on ? yes : no}</span>
);

export default function Launch() {
  const { toast } = useApp();
  const [s, setS] = useState(null);
  const [services, setServices] = useState([]);
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(false);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    api('GET', '/settings/admin').then((r) => setS(r.settings)).catch((e) => toast(e.message, 'bad'));
    Services.list().then(setServices).catch(() => {});
    const t = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(t);
  }, [toast]);

  const set = (part, k, v) => setS((x) => ({ ...x, [part]: { ...x[part], [k]: v } }));

  const save = async (patch, msg = 'Saved: live on the website') => {
    setBusy(true);
    try {
      const r = await api('PUT', '/settings', patch || { launch: s.launch, promo: s.promo, decor: s.decor });
      setS(r.settings);
      toast(msg);
    } catch (e) { toast(e.message, 'bad'); }
    finally { setBusy(false); }
  };

  const previewUrl = useMemo(() => (SITE_URL && s?.launch?.previewKey ? `${SITE_URL}/?preview=${s.launch.previewKey}` : ''), [s]);

  if (!s) return <div className="grid place-items-center py-24"><Spinner /></div>;
  const { launch, promo, decor } = s;
  const launchMs = new Date(launch.at).getTime() - now;
  const offerOn = promo.active && promo.percent > 0;
  const toggleId = (id) => set('promo', 'serviceIds', promo.serviceIds.includes(id) ? promo.serviceIds.filter((x) => x !== id) : [...promo.serviceIds, id]);
  const sample = services.find((x) => x.pricing?.oneTime?.amount || x.pricing?.monthly?.amount);
  const sampleAmt = sample ? (sample.pricing.oneTime?.amount || sample.pricing.monthly?.amount) : null;

  return (
    <div className="grid gap-6 max-w-3xl">
      <header className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <p className="mono text-mute">Website</p>
          <h1 className="font-display text-[28px] sm:text-[34px] tracking-tight mt-1">Launch &amp; offers</h1>
          <p className="text-silver mt-1.5 text-[14.5px]">Countdown lock, discount pop-up and seasonal decorations. Changes go live as soon as you save.</p>
        </div>
        <button className="btn btn-primary" disabled={busy} onClick={() => save()}>{busy ? 'Saving…' : 'Save all'}</button>
      </header>

      {/* ---------- launch lock ---------- */}
      <Card title="Launch countdown" badge={<On on={launch.enabled && launchMs > 0} yes={left(launchMs)} no={launch.enabled ? 'Website is open' : 'Lock off'} />}
        note="While locked, visitors see the blurred site behind a running countdown. You can still edit services and prices; they show the moment the site opens.">
        <Row title="Lock website until launch" hint="Turn off to open the website right now."><Switch checked={launch.enabled} onChange={(v) => set('launch', 'enabled', v)} label="Lock website" /></Row>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="field">
            <label>Time zone</label>
            <select value={launch.tz || 'Africa/Johannesburg'} onChange={(e) => set('launch', 'tz', e.target.value)}>
              {ZONES.map(([z, n]) => <option key={z} value={z}>{n}</option>)}
            </select>
            <p className="hint">The website opens at the same moment everywhere.</p>
          </div>
          <div className="field">
            <label>Opens at ({(ZONES.find(([z]) => z === (launch.tz || 'Africa/Johannesburg')) || [, launch.tz])[1]})</label>
            <input type="datetime-local" value={toZoned(launch.at, launch.tz || 'Africa/Johannesburg')} onChange={(e) => e.target.value && set('launch', 'at', fromZoned(e.target.value, launch.tz || 'Africa/Johannesburg'))} />
            <p className="hint">= {fmtIn(launch.at, 'Asia/Karachi')} Pakistan · {fmtIn(launch.at, 'Europe/London')} UK · {fmtIn(launch.at, 'America/New_York')} New York</p>
          </div>
          <div className="field">
            <label>Heading</label>
            <input maxLength={80} value={launch.title} onChange={(e) => set('launch', 'title', e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label>Message under the heading</label>
          <textarea maxLength={240} value={launch.message} onChange={(e) => set('launch', 'message', e.target.value)} style={{ minHeight: 80 }} />
        </div>
        <div className="rounded-2xl border border-line p-4 grid gap-2">
          <p className="text-[14px]">Private preview link</p>
          <p className="text-[12.5px] text-mute">Opens the real website without the lock, only for whoever has this link. Use it to check prices and the offer before launch.</p>
          {previewUrl ? (
            <div className="flex gap-2 flex-wrap items-center">
              <code className="text-[12.5px] break-all bg-[var(--field)] border border-line rounded-lg px-2.5 py-1.5">{previewUrl}</code>
              <button className="btn btn-ghost !h-9" onClick={() => { navigator.clipboard?.writeText(previewUrl); toast('Preview link copied'); }}>Copy</button>
              <a className="btn btn-ghost !h-9" href={previewUrl} target="_blank" rel="noreferrer">Open</a>
              <button className="btn btn-ghost !h-9" disabled={busy} onClick={() => save({ launch: { newPreviewKey: true } }, 'New preview link made; the old one stops working')}>New link</button>
            </div>
          ) : <p className="text-[12.5px] text-mute">Preview key: <span className="mono">{launch.previewKey}</span> (add <span className="mono">?preview=KEY</span> to the website address)</p>}
        </div>
      </Card>

      {/* ---------- discount ---------- */}
      <Card title="Discount offer" badge={<On on={offerOn} yes={`${promo.percent}% off live`} no="No offer" />}
        note="The discount is applied to the real prices on the website: the old price is crossed out and the new price is shown with a badge. Custom-quote services are not changed.">
        <Row title="Offer active" hint="Applies the discount to prices on the website."><Switch checked={promo.active} onChange={(v) => set('promo', 'active', v)} label="Offer active" /></Row>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="field">
            <label>Discount (%)</label>
            <input type="number" min="0" max="90" step="1" value={promo.percent} onChange={(e) => set('promo', 'percent', Math.max(0, Math.min(90, Number(e.target.value) || 0)))} />
            <p className="hint">{sample && sampleAmt ? `e.g. ${sample.title}: ${sample.currency} ${sampleAmt.toLocaleString()} → ${sample.currency} ${Math.round(sampleAmt * (100 - promo.percent) / 100).toLocaleString()}` : '0 to 90%'}</p>
          </div>
          <div className="field">
            <label>Offer ends (optional)</label>
            <input type="datetime-local" value={toLocal(promo.endsAt)} onChange={(e) => set('promo', 'endsAt', fromLocal(e.target.value))} />
            <p className="hint">{promo.endsAt ? <button type="button" className="underline" onClick={() => set('promo', 'endsAt', null)}>Clear end date</button> : 'Leave empty to run until you turn it off.'}</p>
          </div>
        </div>

        <div className="grid gap-3">
          <p className="lbl !mb-0">Which services get the discount</p>
          <div className="seg w-fit">
            <button type="button" aria-pressed={promo.applyTo === 'all'} onClick={() => set('promo', 'applyTo', 'all')}>All services</button>
            <button type="button" aria-pressed={promo.applyTo === 'selected'} onClick={() => set('promo', 'applyTo', 'selected')}>Selected only</button>
          </div>
          {promo.applyTo === 'selected' && (
            <div className="grid sm:grid-cols-2 gap-2">
              {services.map((x) => (
                <label key={x.id} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 cursor-pointer ${promo.serviceIds.includes(x.id) ? 'border-indigo/60 bg-indigo/10' : 'border-line'}`}>
                  <input type="checkbox" className="accent-[#6d5cff] w-4 h-4" checked={promo.serviceIds.includes(x.id)} onChange={() => toggleId(x.id)} />
                  <span className="text-[14px]">{x.title}{!x.active && <span className="text-mute"> (hidden)</span>}</span>
                </label>
              ))}
              {!services.length && <p className="text-[13px] text-mute">No services yet.</p>}
            </div>
          )}
          {promo.applyTo === 'selected' && <p className="text-[12.5px] text-mute">{promo.serviceIds.length} selected</p>}
        </div>

        <div className="rounded-2xl border border-line p-4 grid gap-4">
          <Row title="Show offer pop-up" hint="Ad pop-up with the % off. Visitors can close it with ✕. Shows after the site opens."><Switch checked={promo.popup} onChange={(v) => set('promo', 'popup', v)} label="Show pop-up" /></Row>
          {promo.popup && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="field"><label>Pop-up title</label><input maxLength={80} value={promo.title} onChange={(e) => set('promo', 'title', e.target.value)} /></div>
                <div className="field"><label>Button text</label><input maxLength={40} value={promo.cta} onChange={(e) => set('promo', 'cta', e.target.value)} /></div>
              </div>
              <div className="field"><label>Pop-up text</label><textarea maxLength={240} value={promo.text} onChange={(e) => set('promo', 'text', e.target.value)} style={{ minHeight: 70 }} /></div>
              <div className="rounded-2xl p-5 border border-indigo/40 bg-gradient-to-b from-indigo/15 to-transparent">
                <p className="mono text-mute">Pop-up preview</p>
                <p className="font-display text-[44px] leading-none mt-2 grad-text">{promo.percent}% OFF</p>
                <p className="font-display text-[18px] mt-2">{promo.title}</p>
                {promo.text && <p className="text-silver text-[13.5px] mt-1">{promo.text}</p>}
                <span className="btn btn-primary !h-9 mt-3 pointer-events-none">{promo.cta || 'See the offers'} →</span>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary" disabled={busy} onClick={() => save({ promo: s.promo })}>Save offer</button>
          {promo.popup && <button className="btn btn-ghost" disabled={busy} onClick={() => save({ promo: { popup: false } }, 'Pop-up hidden; discount still on')}>Hide pop-up</button>}
          <button className="btn btn-danger" disabled={busy} onClick={() => setRemoving(true)}>Remove offer</button>
        </div>
      </Card>

      {/* ---------- decorations ---------- */}
      <Card title="Christmas decorations" badge={<On on={decor.christmas} yes="Decorated" no="Off" />}
        note="Test version: snow, a string of lights at the top and a small message bar. Turn it off after the holidays.">
        <Row title="Decorate the website" hint="Christmas & New Year week look."><Switch checked={decor.christmas} onChange={(v) => set('decor', 'christmas', v)} label="Decorate" /></Row>
        {decor.christmas && (
          <>
            <Row title="Falling snow"><Switch checked={decor.snow} onChange={(v) => set('decor', 'snow', v)} label="Snow" /></Row>
            <Row title="String lights"><Switch checked={decor.lights} onChange={(v) => set('decor', 'lights', v)} label="Lights" /></Row>
            <div className="field"><label>Message bar (leave empty to hide)</label><input maxLength={80} value={decor.banner} onChange={(e) => set('decor', 'banner', e.target.value)} /></div>
          </>
        )}
        <div><button className="btn btn-primary" disabled={busy} onClick={() => save({ decor: s.decor })}>Save decorations</button></div>
      </Card>

      {removing && (
        <Confirm
          title="Remove the offer?"
          text="The discount and the pop-up are switched off and prices go back to normal on the website."
          confirmLabel="Remove offer"
          onClose={() => setRemoving(false)}
          onConfirm={async () => { await save({ promo: { active: false, popup: false, percent: 0, serviceIds: [], applyTo: 'all', endsAt: null } }, 'Offer removed'); setRemoving(false); }}
        />
      )}
    </div>
  );
}
