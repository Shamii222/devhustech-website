import { useState } from 'react';
import { Switch } from './ui.jsx';
import ServiceIcon, { ICONS } from './ServiceIcon.jsx';
import { priceFor } from '../lib/price.js';

const CURRENCIES = ['ZAR', 'USD', 'EUR', 'GBP', 'AED'];
const blankPrice = { enabled: true, amount: null, from: false, setup: null, note: '' };
export const blankService = {
  title: '', slug: '', category: 'service', icon: 'page', summary: '', description: '', features: [], tag: '', badge: '',
  currency: 'ZAR', pricing: { monthly: { ...blankPrice }, oneTime: { ...blankPrice } }, highlighted: false, showOnHome: true, active: true,
};

function PriceBlock({ title, value, onChange, currency, monthly }) {
  const set = (k, v) => onChange({ ...value, [k]: v });
  return (
    <div className={`rounded-2xl border border-line p-4 grid gap-4 ${value.enabled ? '' : 'opacity-70'}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-medium">{title}</p>
        <label className="flex items-center gap-2 text-[13px] text-silver">Offer this <Switch checked={value.enabled} onChange={(v) => set('enabled', v)} label={`Offer ${title}`} /></label>
      </div>
      {value.enabled && (
        <>
          <div className="field">
            <label>Price ({currency})</label>
            <input type="number" min="0" step="1" inputMode="decimal" value={value.amount ?? ''} onChange={(e) => set('amount', e.target.value === '' ? null : Number(e.target.value))} />
            <p className="hint">Leave empty to show “Custom quote”.</p>
          </div>
          <label className="flex items-center justify-between gap-3 text-[14px]">Show as “From …” <Switch checked={value.from} onChange={(v) => set('from', v)} label="Show as from" /></label>
          {monthly && (
            <div className="field">
              <label>Setup cost ({currency}, optional)</label>
              <input type="number" min="0" step="1" inputMode="decimal" value={value.setup ?? ''} onChange={(e) => set('setup', e.target.value === '' ? null : Number(e.target.value))} />
              <p className="hint">Once-off fee shown in bold under the monthly price. Leave empty to hide it.</p>
            </div>
          )}
          <div className="field"><label>Small note (optional)</label><input maxLength={80} value={value.note || ''} onChange={(e) => set('note', e.target.value)} /><p className="hint">{monthly ? 'Shown under the setup cost, e.g. “Includes hosting & care”.' : 'Shown under the price.'}</p></div>
        </>
      )}
    </div>
  );
}

function Preview({ s }) {
  const [billing, setBilling] = useState('monthly');
  const p = priceFor(s, billing);
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="mono text-mute">Website preview</p>
        <div className="seg">
          <button type="button" aria-pressed={billing === 'monthly'} onClick={() => setBilling('monthly')}>Per month</button>
          <button type="button" aria-pressed={billing === 'oneTime'} onClick={() => setBilling('oneTime')}>One time</button>
        </div>
      </div>
      <div className={`card p-6 ${s.highlighted ? '!border-indigo/60 bg-gradient-to-b from-indigo/15 to-transparent' : ''}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="w-10 h-10 rounded-xl grid place-items-center bg-gradient-to-br from-indigo/25 to-blue/10 border border-line text-silver"><ServiceIcon name={s.icon} /></span>
          <div className="flex gap-1.5 flex-wrap justify-end">{s.tag && <span className="tag">{s.tag}</span>}{s.badge && <span className="tag !border-indigo/60 !text-ink">{s.badge}</span>}</div>
        </div>
        <p className="font-display text-xl mt-5">{s.title || 'Service title'}</p>
        <p className="text-silver text-[14px] mt-1.5">{s.summary || 'Short summary shown on the card.'}</p>
        <div className="mt-5 pt-5 border-t border-line">
          {p.state === 'price' ? (
            <>{p.prefix && <span className="mono text-mute block mb-1">{p.prefix}</span>}<span className="price text-3xl">{p.text}</span> <span className="text-silver text-[13px]">{p.suffix}</span></>
          ) : <span className="price text-2xl">{p.text}</span>}
          {p.setup && <span className="block text-[18px] font-bold mt-1.5">Setup cost: {p.setup}</span>}
          {p.note && <span className="block text-[12.5px] text-mute mt-1">{p.note}</span>}
        </div>
        {s.features.length > 0 && <ul className="mt-4 grid gap-1.5 text-[13.5px]">{s.features.map((f, i) => <li key={i}><span className="text-indigo">✓</span> {f}</li>)}</ul>}
      </div>
      {!s.active && <p className="text-[13px] text-warn">Hidden — not shown on the website.</p>}
    </div>
  );
}

export default function ServiceEditor({ initial, onSave, onCancel }) {
  const [s, setS] = useState(() => ({ ...blankService, ...initial, pricing: { monthly: { ...blankPrice, ...initial?.pricing?.monthly }, oneTime: { ...blankPrice, ...initial?.pricing?.oneTime } } }));
  const [featuresText, setFeaturesText] = useState((initial?.features || []).join('\n'));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const set = (k) => (v) => setS((x) => ({ ...x, [k]: v?.target ? v.target.value : v }));
  const setPrice = (k) => (v) => setS((x) => ({ ...x, pricing: { ...x.pricing, [k]: v } }));
  const features = featuresText.split('\n').map((f) => f.trim()).filter(Boolean);
  const data = { ...s, features };

  const submit = async (e) => {
    e.preventDefault();
    if (!s.title.trim()) { setError('Please enter a title.'); return; }
    setBusy(true); setError('');
    try { await onSave(data); } catch (err) { setError(err.message); setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="min-h-full flex flex-col">
      <div className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line px-5 sm:px-7 h-16 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg truncate">{initial?.id ? `Edit: ${initial.title}` : 'New service'}</h2>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </div>

      <div className="p-5 sm:p-7 grid gap-8">
        {error && <p className="rounded-xl border border-bad/50 bg-bad/10 px-4 py-2.5 text-[14px]" role="alert">{error}</p>}

        <section className="grid gap-4">
          <p className="mono text-mute">Basics</p>
          <div className="field"><label htmlFor="s-title">Title *</label><input id="s-title" maxLength={80} value={s.title} onChange={set('title')} required /></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="field"><label>Shown under</label>
              <div className="seg w-full">
                <button type="button" className="flex-1" aria-pressed={s.category === 'package'} onClick={() => set('category')('package')}>Website packages</button>
                <button type="button" className="flex-1" aria-pressed={s.category === 'service'} onClick={() => set('category')('service')}>More services</button>
              </div>
            </div>
            <div className="field"><label htmlFor="s-slug">URL slug</label><input id="s-slug" value={s.slug} onChange={set('slug')} /><p className="hint">Leave empty to create it from the title.</p></div>
          </div>
          <div className="field"><label>Icon</label>
            <div className="flex flex-wrap gap-2">
              {ICONS.map((ic) => (
                <button key={ic} type="button" onClick={() => set('icon')(ic)} aria-pressed={s.icon === ic} aria-label={ic}
                  className={`w-11 h-11 rounded-xl grid place-items-center border ${s.icon === ic ? 'border-indigo bg-indigo/15 text-ink' : 'border-line text-silver hover:bg-[var(--hover)]'}`}><ServiceIcon name={ic} /></button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="field"><label htmlFor="s-tag">Small label (optional)</label><input id="s-tag" maxLength={40} value={s.tag} onChange={set('tag')} /></div>
            <div className="field"><label htmlFor="s-badge">Badge (optional)</label><input id="s-badge" maxLength={30} value={s.badge} onChange={set('badge')} /></div>
          </div>
        </section>

        <section className="grid gap-4">
          <p className="mono text-mute">Description</p>
          <div className="field"><label htmlFor="s-sum">Short summary (cards)</label><textarea id="s-sum" className="!min-h-[80px]" maxLength={220} value={s.summary} onChange={set('summary')} /><p className="hint">{s.summary.length}/220</p></div>
          <div className="field"><label htmlFor="s-desc">Full description (services page)</label><textarea id="s-desc" maxLength={2000} value={s.description} onChange={set('description')} /></div>
          <div className="field"><label htmlFor="s-feat">What’s included — one per line</label><textarea id="s-feat" value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} /></div>
        </section>

        <section className="grid gap-4">
          <div className="flex items-center justify-between gap-3">
            <p className="mono text-mute">Pricing</p>
            <div className="field !mb-0"><select className="inp !py-2 !w-auto" value={s.currency} onChange={set('currency')} aria-label="Currency">{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <PriceBlock title="Per month" value={s.pricing.monthly} onChange={setPrice('monthly')} currency={s.currency} monthly />
            <PriceBlock title="One time" value={s.pricing.oneTime} onChange={setPrice('oneTime')} currency={s.currency} />
          </div>
        </section>

        <section className="grid gap-3">
          <p className="mono text-mute">Visibility</p>
          {[['active', 'Show on the website'], ['showOnHome', 'Show on the home page'], ['highlighted', 'Highlight this card']].map(([k, l]) => (
            <label key={k} className="flex items-center justify-between gap-3 card px-4 py-3 text-[14.5px]">{l}<Switch checked={s[k]} onChange={set(k)} label={l} /></label>
          ))}
        </section>

        <section><Preview s={data} /></section>
      </div>
    </form>
  );
}
