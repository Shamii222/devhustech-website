import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useRouter } from '../lib/router.jsx';
import Split from '../components/Split.jsx';
import Logo from '../components/Logo.jsx';
import { WaIcon } from '../components/Footer.jsx';
import { useServices } from '../lib/services.jsx';
import { submitQuote } from '../lib/api.js';
import { COUNTRIES, DEFAULT_COUNTRY, findCountry } from '../lib/countries.js';
import { SITE } from '../config/site.js';
import EmailLink from '../components/EmailLink.jsx';

const BILLING_OPTIONS = [
  { id: 'monthly', label: 'Per month' },
  { id: 'one-time', label: 'One time' },
  { id: 'not-sure', label: 'Not sure yet' },
];

const RULES = {
  firstName: (v) => v.trim().length >= 1 || 'Please enter your first name.',
  lastName: (v) => v.trim().length >= 1 || 'Please enter your last name.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email.',
  phone: (v) => v.replace(/\D/g, '').length >= 6 || 'Please enter a phone number.',
  message: (v) => v.trim().length >= 10 || 'Please tell us a little more about what you need.',
};

const empty = { firstName: '', lastName: '', email: '', country: DEFAULT_COUNTRY, phone: '', company: '', serviceId: '', billing: 'not-sure', message: '', website: '' };

export default function Quote() {
  const { query } = useRouter();
  const { services } = useServices();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');
  const refs = useRef({});

  // Pre-fill from links like /quote?service=<id>&billing=monthly
  useEffect(() => {
    const sid = query.get('service');
    const b = query.get('billing');
    setForm((f) => ({
      ...f,
      serviceId: sid && services.some((s) => s.id === sid) ? sid : f.serviceId,
      billing: BILLING_OPTIONS.some((o) => o.id === b) ? b : f.billing,
    }));
  }, [query, services]);

  const country = useMemo(() => findCountry(form.country), [form.country]);
  const set = (k) => (e) => {
    const v = e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k] && RULES[k] && RULES[k](v) === true) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    for (const [k, rule] of Object.entries(RULES)) { const r = rule(form[k]); if (r !== true) errs[k] = r; }
    setErrors(errs);
    const firstBad = Object.keys(RULES).find((k) => errs[k]);
    if (firstBad) { refs.current[firstBad]?.focus(); return; }

    const svc = services.find((s) => s.id === form.serviceId);
    const payload = {
      firstName: form.firstName.trim(), lastName: form.lastName.trim(),
      name: `${form.firstName.trim()} ${form.lastName.trim()}`, email: form.email,
      country: country[1], countryCode: country[0], dialCode: country[2],
      phone: form.phone, company: form.company,
      serviceId: svc && !String(svc.id).startsWith('default-') ? svc.id : undefined,
      service: svc ? svc.title : '',
      billing: form.billing, message: form.message, website: form.website,
    };
    setStatus('sending'); setServerError('');
    try {
      const res = await submitQuote(payload);
      setResult({ ...payload, reference: res.reference });
      setStatus('done');
      setTimeout(() => document.getElementById('quote-done')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
    } catch (err) {
      if (err.details) setErrors(err.details);
      setServerError(err.status === 429 ? 'Too many requests from your connection. Please try again in a few minutes, or email us directly.' : err.message || 'Something went wrong. Please try again, or email us directly.');
      setStatus('error');
    }
  };

  const reset = () => { setForm({ ...empty, country: form.country }); setResult(null); setStatus('idle'); };
  const err = (k) => errors[k] && <p className="mt-1.5 text-[12.5px] text-[#ff8a8a]">{errors[k]}</p>;
  const fieldCls = (k) => `field${errors[k] ? ' bad' : ''}`;

  return (
    <section className="px-5 md:px-10 pt-36 md:pt-40 pb-24 grid lg:grid-cols-12 gap-10">
      <div className="lg:col-span-5">
        <p className="mono text-silver eyebrow mb-7 rise">Get a Quote</p>
        <Split as="h1" className="display d-xl">Tell us about your project.</Split>
        <p className="mt-7 text-[16px] md:text-[17px] text-silver/90 rise">Share your details and what you need. We’ll reply with a clear scope, timeline and price, per month or one time.</p>
        <ul className="mt-10 grid gap-3 text-silver/90 rise">
          <li className="flex gap-3"><span className="text-indigo">✓</span> Single-page, moderate or business-level websites</li>
          <li className="flex gap-3"><span className="text-indigo">✓</span> Revamps of existing websites</li>
          <li className="flex gap-3"><span className="text-indigo">✓</span> Hosting & SSL included in every plan</li>
          <li className="flex gap-3"><span className="text-indigo">✓</span> Domain included on monthly plans</li>
        </ul>
        <div className="mt-10 grid gap-2 text-silver rise">
          <p className="mono text-mute mb-1">Prefer to talk?</p>
          <EmailLink email={SITE.email} subject="Quote request" className="hover:text-ink" />
          <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="hover:text-ink inline-flex items-center gap-2"><WaIcon /> {SITE.phoneDisplay} (WhatsApp)</a>
        </div>
        <p className="mt-8 text-silver/80 rise">Not sure about budget? Read <Link to="/insights/website-cost-south-africa" className="text-ink underline decoration-indigo/60 underline-offset-4">how much a website costs in South Africa</Link>.</p>
      </div>

      <div className="lg:col-span-7">
        {status !== 'done' ? (
          <form onSubmit={onSubmit} className="card p-6 md:p-10 grid gap-5" noValidate>
            <p className="mono text-mute">Personal details</p>
            <div className="grid sm:grid-cols-2 gap-5">
              <div className={fieldCls('firstName')}>
                <label htmlFor="q-first">First name *</label>
                <input id="q-first" ref={(el) => { refs.current.firstName = el; }} value={form.firstName} onChange={set('firstName')} autoComplete="given-name" required aria-invalid={!!errors.firstName} />
                {err('firstName')}
              </div>
              <div className={fieldCls('lastName')}>
                <label htmlFor="q-last">Last name *</label>
                <input id="q-last" ref={(el) => { refs.current.lastName = el; }} value={form.lastName} onChange={set('lastName')} autoComplete="family-name" required aria-invalid={!!errors.lastName} />
                {err('lastName')}
              </div>
              <div className={fieldCls('email')}>
                <label htmlFor="q-email">Email *</label>
                <input id="q-email" ref={(el) => { refs.current.email = el; }} type="email" value={form.email} onChange={set('email')} autoComplete="email" required aria-invalid={!!errors.email} />
                {err('email')}
              </div>
              <div className="field">
                <label htmlFor="q-company">Company or business</label>
                <input id="q-company" value={form.company} onChange={set('company')} autoComplete="organization" />
              </div>
              <div className={fieldCls('country')}>
                <label htmlFor="q-country">Country *</label>
                <select id="q-country" value={form.country} onChange={set('country')} autoComplete="country">
                  {COUNTRIES.map(([code, name, dial]) => <option key={code} value={code}>{name} ({dial})</option>)}
                </select>
                {err('country')}
              </div>
              <div className={fieldCls('phone')}>
                <label htmlFor="q-phone">Phone number *</label>
                <div className="phone-wrap">
                  <span className="dial" aria-hidden="true">{country[2]}</span>
                  <input id="q-phone" ref={(el) => { refs.current.phone = el; }} type="tel" inputMode="tel" value={form.phone} onChange={set('phone')} autoComplete="tel-national" required aria-invalid={!!errors.phone} aria-describedby="q-dial" />
                </div>
                <span id="q-dial" className="sr-only">Dialling code {country[2]}</span>
                {err('phone')}
              </div>
            </div>

            <p className="mono text-mute mt-3">Your project</p>
            <div className="grid sm:grid-cols-2 gap-5 items-start">
              <div className="field">
                <label htmlFor="q-service">Service you’re interested in</label>
                <select id="q-service" value={form.serviceId} onChange={set('serviceId')}>
                  <option value="">Not sure yet</option>
                  {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
                </select>
              </div>
              <fieldset className="min-w-0">
                <legend className="block text-[13px] text-silver mb-2">Preferred billing</legend>
                <div className="grid grid-cols-3 gap-2">
                  {BILLING_OPTIONS.map((o) => (
                    <label key={o.id} className={`cursor-pointer select-none rounded-[14px] border px-2 h-[50px] flex items-center justify-center text-center leading-tight text-[13.5px] transition-colors ${form.billing === o.id ? 'border-indigo bg-indigo/15 text-ink' : 'border-line text-silver hover:border-[var(--ghost-line-h)]'}`}>
                      <input type="radio" name="billing" value={o.id} checked={form.billing === o.id} onChange={set('billing')} className="sr-only" />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className={fieldCls('message')}>
              <label htmlFor="q-message">Your query *</label>
              <textarea id="q-message" ref={(el) => { refs.current.message = el; }} value={form.message} onChange={set('message')} required aria-invalid={!!errors.message} />
              {err('message')}
            </div>
            <div className="field" aria-hidden="true">
              <input className="hp" tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={set('website')} />
            </div>

            {status === 'error' && (
              <p className="rounded-2xl border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-[14px]" role="alert">
                {serverError} <EmailLink email={SITE.email} subject="Quote request" className="underline" />
              </p>
            )}
            <button className="btn btn-grad btn-primary justify-self-start disabled:opacity-60" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Request quote →'}
            </button>
            <p className="text-[13px] text-mute">We only use your details to reply to this request.</p>
          </form>
        ) : (
          <div id="quote-done" className="card p-6 md:p-10 route-fade" aria-live="polite">
            <Logo className="w-24 mb-6 block" />
            <h2 className="display d-md">Thanks, {result.firstName}. We’ve got your request.</h2>
            <p className="mt-3 text-silver/85">We’ll reply to <span className="text-ink">{result.email}</span> with a scope and price. Your reference is <span className="text-ink font-mono">{result.reference}</span>.</p>
            <dl className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[14px] bg-[var(--field)] border border-line rounded-2xl p-5">
              <div><dt className="mono text-mute">Phone</dt><dd className="mt-1">{result.dialCode} {result.phone}</dd></div>
              <div><dt className="mono text-mute">Country</dt><dd className="mt-1">{result.country}</dd></div>
              <div><dt className="mono text-mute">Service</dt><dd className="mt-1">{result.service || 'Not sure yet'}</dd></div>
              <div><dt className="mono text-mute">Billing</dt><dd className="mt-1">{BILLING_OPTIONS.find((o) => o.id === result.billing)?.label}</dd></div>
            </dl>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi DevHusTech, I just sent quote request ${result.reference}.`)}`} target="_blank" rel="noreferrer" className="btn btn-grad btn-primary"><WaIcon size={18} /> Follow up on WhatsApp</a>
              <button type="button" onClick={reset} className="btn btn-ghost">New request</button>
              <Link to="/services" className="btn btn-ghost">Back to services</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
