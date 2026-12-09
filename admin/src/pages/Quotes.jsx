import { useCallback, useEffect, useState } from 'react';
import { Quotes as Api } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { BILLING_LABEL, Confirm, Empty, Modal, Spinner, STATUS, StatusBadge, timeAgo } from '../components/ui.jsx';

const TABS = [['', 'All'], ['new', 'New'], ['contacted', 'Contacted'], ['won', 'Won'], ['closed', 'Closed']];

function Detail({ q, onChange, onDelete, onClose }) {
  const { toast } = useApp();
  const [notes, setNotes] = useState(q.notes || '');
  const [saving, setSaving] = useState(false);
  const phoneDigits = `${q.dialCode || ''}${q.phone}`.replace(/\D/g, '');
  const update = async (patch, msg) => {
    setSaving(true);
    try { onChange(await Api.update(q.id, patch)); toast(msg); } catch (e) { toast(e.message, 'bad'); } finally { setSaving(false); }
  };
  const row = (label, value) => <div><dt className="text-[12px] text-mute">{label}</dt><dd className="mt-0.5 break-words">{value || '—'}</dd></div>;
  return (
    <div>
      <div className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line px-5 sm:px-7 h-16 flex items-center justify-between gap-3">
        <div className="min-w-0"><p className="font-display text-lg truncate">{q.name}</p><p className="text-[12px] text-mute font-mono">{q.reference}</p></div>
        <button className="icon-btn" onClick={onClose} aria-label="Close"><svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      </div>
      <div className="p-5 sm:p-7 grid gap-7">
        <div className="flex flex-wrap gap-2">
          <a className="btn btn-primary" href={`mailto:${q.email}?subject=${encodeURIComponent(`Your DevHusTech quote (${q.reference})`)}`}>Reply by email</a>
          <a className="btn btn-ghost" href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn btn-ghost" href={`tel:+${phoneDigits}`}>Call</a>
        </div>
        <dl className="card p-5 grid sm:grid-cols-2 gap-4 text-[14.5px]">
          {row('Email', <a className="underline" href={`mailto:${q.email}`}>{q.email}</a>)}
          {row('Phone', `${q.dialCode || ''} ${q.phone}`)}
          {row('Country', q.country)}
          {row('Company / business', q.company)}
          {row('Service', q.service || 'Not sure yet')}
          {row('Billing', BILLING_LABEL[q.billing])}
          {row('Received', new Date(q.createdAt).toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short' }))}
        </dl>
        <div>
          <p className="mono text-mute mb-2">Their query</p>
          <p className="card p-5 whitespace-pre-wrap text-[15px] leading-relaxed">{q.message}</p>
        </div>
        <div>
          <p className="mono text-mute mb-2">Status</p>
          <div className="seg flex-wrap">
            {Object.entries(STATUS).map(([k, v]) => <button key={k} type="button" disabled={saving} aria-pressed={q.status === k} onClick={() => q.status !== k && update({ status: k }, `Marked as ${v.label.toLowerCase()}`)}>{v.label}</button>)}
          </div>
        </div>
        <div className="field">
          <label htmlFor="notes">Internal notes</label>
          <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <button className="btn btn-ghost mt-3" disabled={saving || notes === (q.notes || '')} onClick={() => update({ notes }, 'Notes saved')}>Save notes</button>
        </div>
        <button className="btn btn-danger justify-self-start" onClick={onDelete}>Delete request</button>
      </div>
    </div>
  );
}

export default function Quotes() {
  const { query, toast } = useApp();
  const [status, setStatus] = useState(query.get('status') || '');
  const [q, setQ] = useState('');
  const [data, setData] = useState(null);
  const [openId, setOpenId] = useState(query.get('open'));
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(() => Api.list({ status, q, limit: 100 }).then(setData).catch((e) => { toast(e.message, 'bad'); setData({ quotes: [], counts: {} }); }), [status, q, toast]);
  useEffect(() => { const t = setTimeout(load, q ? 250 : 0); return () => clearTimeout(t); }, [load, q]);
  // demo: new requests sent from the website preview in another tab appear without reloading
  useEffect(() => {
    const on = () => load();
    window.addEventListener('storage', on);
    window.addEventListener('focus', on);
    return () => { window.removeEventListener('storage', on); window.removeEventListener('focus', on); };
  }, [load]);

  const open = data?.quotes.find((x) => x.id === openId);
  const counts = data?.counts || {};
  const all = Object.values(counts).reduce((a, b) => a + b, 0);
  const replace = (nq) => setData((d) => ({ ...d, quotes: d.quotes.map((x) => (x.id === nq.id ? nq : x)) }));

  return (
    <div className="fade-in">
      <p className="mono text-mute">Quote requests</p>
      <h1 className="font-display text-3xl sm:text-4xl tracking-tight mt-2">Inbox</h1>
      <p className="text-silver mt-2 text-[15px]">Every “Get a Quote” form sent from the website.</p>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="seg flex-wrap">
          {TABS.map(([k, l]) => <button key={k} aria-pressed={status === k} onClick={() => setStatus(k)}>{l} <span className="opacity-70">{k ? counts[k] || 0 : all}</span></button>)}
        </div>
        <input className="inp sm:!w-72" type="search" placeholder="Search name, email, company…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search quote requests" />
      </div>

      <div className="mt-5">
        {!data ? <Spinner /> : data.quotes.length === 0 ? <Empty>No quote requests here yet.</Empty> : (
          <ul className="card divide-y divide-line overflow-hidden">
            {data.quotes.map((x) => (
              <li key={x.id}>
                <button onClick={() => setOpenId(x.id)} className="w-full text-left flex flex-wrap items-center gap-x-4 gap-y-2 p-4 sm:px-5 hover:bg-[var(--hover)]">
                  {x.status === 'new' && <span className="w-2 h-2 rounded-full bg-indigo" aria-label="New" />}
                  <div className="min-w-0 flex-1 basis-56">
                    <p className={`truncate ${x.status === 'new' ? 'font-semibold' : 'font-medium'}`}>{x.name}{x.company && <span className="text-mute font-normal"> · {x.company}</span>}</p>
                    <p className="text-[13px] text-mute truncate">{x.service || 'Not sure yet'} · {BILLING_LABEL[x.billing]} · {x.country}</p>
                  </div>
                  <StatusBadge status={x.status} />
                  <span className="text-[13px] text-mute w-20 text-right">{timeAgo(x.createdAt)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {open && (
        <Modal side title={`Quote from ${open.name}`} onClose={() => setOpenId(null)}>
          <Detail key={open.id} q={open} onChange={replace} onClose={() => setOpenId(null)} onDelete={() => setDeleting(open)} />
        </Modal>
      )}
      {deleting && (
        <Confirm title="Delete this request?" text={`The request from ${deleting.name} will be removed permanently.`} onClose={() => setDeleting(null)}
          onConfirm={async () => { await Api.remove(deleting.id); setOpenId(null); setData((d) => ({ ...d, quotes: d.quotes.filter((x) => x.id !== deleting.id), counts: { ...d.counts, [deleting.status]: (d.counts[deleting.status] || 1) - 1 } })); toast('Request deleted'); }} />
      )}
    </div>
  );
}
