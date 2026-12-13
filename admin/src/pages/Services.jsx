import { useEffect, useState } from 'react';
import { Services as Api } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { priceFor } from '../lib/price.js';
import { Confirm, Empty, Modal, Spinner, Switch } from '../components/ui.jsx';
import ServiceIcon from '../components/ServiceIcon.jsx';
import ServiceEditor from '../components/ServiceEditor.jsx';

const PriceCell = ({ s, billing, label }) => {
  const p = priceFor(s, billing);
  return (
    <div className="min-w-[110px]">
      <p className="text-[11.5px] text-mute">{label}</p>
      <p className={`text-[14px] ${p.state === 'unavailable' ? 'text-mute' : ''}`}>{p.state === 'price' ? `${p.prefix ? 'from ' : ''}${p.text}` : p.state === 'custom' ? 'Custom quote' : '—'}</p>
      {p.setup && <p className="text-[11.5px] text-mute">+ {p.setup} setup</p>}
    </div>
  );
};

export default function Services() {
  const { toast } = useApp();
  const [list, setList] = useState(null);
  const [editing, setEditing] = useState(null); // null | {} (new) | service
  const [deleting, setDeleting] = useState(null);

  useEffect(() => { Api.list().then(setList).catch((e) => { toast(e.message, 'bad'); setList([]); }); }, [toast]);

  const save = async (data) => {
    if (editing?.id) {
      const s = await Api.update(editing.id, data);
      setList((l) => l.map((x) => (x.id === s.id ? s : x)));
      toast('Service saved — live on the website');
    } else {
      const s = await Api.create(data);
      setList((l) => [...l, s]);
      toast('Service added');
    }
    setEditing(null);
  };
  const toggle = async (s, active) => {
    setList((l) => l.map((x) => (x.id === s.id ? { ...x, active } : x)));
    try { await Api.update(s.id, { active }); toast(active ? 'Service is now visible' : 'Service hidden from the website'); }
    catch (e) { toast(e.message, 'bad'); setList((l) => l.map((x) => (x.id === s.id ? { ...x, active: !active } : x))); }
  };
  const move = async (i, dir) => {
    const next = [...list]; const j = i + dir;
    [next[i], next[j]] = [next[j], next[i]];
    setList(next);
    try { await Api.reorder(next.map((x) => x.id)); } catch (e) { toast(e.message, 'bad'); }
  };

  return (
    <div className="fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono text-mute">Services</p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight mt-2">Services & pricing</h1>
          <p className="text-silver mt-2 text-[15px] max-w-xl">Everything here appears on the website’s Services page. Edit titles, descriptions and prices for per month and one time.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditing({})}>+ Add service</button>
      </div>

      <div className="mt-8">
        {!list ? <Spinner /> : list.length === 0 ? <Empty>No services yet. Add your first service.</Empty> : (
          <ul className="grid gap-3">
            {list.map((s, i) => (
              <li key={s.id} className={`card p-4 sm:p-5 flex flex-wrap items-center gap-x-5 gap-y-4 ${s.active ? '' : 'opacity-60'}`}>
                <div className="flex flex-col -my-1">
                  <button className="icon-btn !h-7" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${s.title} up`}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 15l6-6 6 6" /></svg></button>
                  <button className="icon-btn !h-7" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label={`Move ${s.title} down`}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 9l6 6 6-6" /></svg></button>
                </div>
                <span className="w-11 h-11 shrink-0 rounded-xl grid place-items-center bg-gradient-to-br from-indigo/25 to-blue/10 border border-line text-silver"><ServiceIcon name={s.icon} /></span>
                <div className="min-w-0 flex-1 basis-52">
                  <p className="font-medium flex flex-wrap items-center gap-2">{s.title}{s.highlighted && <span className="tag !border-indigo/60">Highlighted</span>}</p>
                  <p className="text-[13px] text-mute mt-0.5 truncate">{s.category === 'package' ? 'Website package' : 'Service'}{s.summary ? ` · ${s.summary}` : ''}</p>
                </div>
                <div className="flex gap-5">
                  <PriceCell s={s} billing="monthly" label="Per month" />
                  <PriceCell s={s} billing="oneTime" label="One time" />
                </div>
                <div className="flex items-center gap-3 ml-auto">
                  <label className="flex items-center gap-2 text-[13px] text-silver"><span className="hidden sm:inline">{s.active ? 'Live' : 'Hidden'}</span><Switch checked={s.active} onChange={(v) => toggle(s, v)} label={`Show ${s.title} on website`} /></label>
                  <button className="btn btn-ghost !h-9" onClick={() => setEditing(s)}>Edit</button>
                  <button className="icon-btn" onClick={() => setDeleting(s)} aria-label={`Delete ${s.title}`}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16 M10 11v6 M14 11v6 M6 7l1 13h10l1-13 M9 7V4h6v3" /></svg></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {editing && <Modal side title="Service editor" onClose={() => setEditing(null)}><ServiceEditor initial={editing} onSave={save} onCancel={() => setEditing(null)} /></Modal>}
      {deleting && (
        <Confirm title={`Delete “${deleting.title}”?`} text="It will be removed from the website immediately. To keep it for later, hide it instead." onClose={() => setDeleting(null)}
          onConfirm={async () => { await Api.remove(deleting.id); setList((l) => l.filter((x) => x.id !== deleting.id)); toast('Service deleted'); }} />
      )}
    </div>
  );
}
