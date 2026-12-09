import { useEffect, useState } from 'react';
import { Projects as Api } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { hostOf, PROJECT_TYPES, TYPE_LABEL } from '../lib/projects.js';
import { Confirm, Empty, Modal, Spinner, Switch } from '../components/ui.jsx';
import ProjectPreview from '../components/ProjectPreview.jsx';
import ProjectEditor from '../components/ProjectEditor.jsx';

const Chevron = ({ d }) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={d} /></svg>;

export default function Projects() {
  const { toast } = useApp();
  const [list, setList] = useState(null);
  const [editing, setEditing] = useState(null); // null | {} (new) | project
  const [deleting, setDeleting] = useState(null);
  const [type, setType] = useState('all');

  useEffect(() => { Api.list().then(setList).catch((e) => { toast(e.message, 'bad'); setList([]); }); }, [toast]);

  const save = async (data) => {
    if (editing?.id) {
      const p = await Api.update(editing.id, data);
      setList((l) => l.map((x) => (x.id === p.id ? p : x)));
      toast('Project saved: live on the website');
    } else {
      const p = await Api.create(data);
      setList((l) => [...l, p]);
      toast('Project added to the website');
    }
    setEditing(null);
  };
  const patch = async (p, change, msg) => {
    setList((l) => l.map((x) => (x.id === p.id ? { ...x, ...change } : x)));
    try { await Api.update(p.id, change); toast(msg); }
    catch (e) { toast(e.message, 'bad'); setList((l) => l.map((x) => (x.id === p.id ? p : x))); }
  };
  const move = async (i, dir) => {
    const next = [...list]; const j = i + dir;
    [next[i], next[j]] = [next[j], next[i]];
    setList(next);
    try { await Api.reorder(next.map((x) => x.id)); } catch (e) { toast(e.message, 'bad'); }
  };

  const counts = (list || []).reduce((m, p) => ({ ...m, [p.type]: (m[p.type] || 0) + 1 }), {});
  const filtering = type !== 'all';
  const shown = (list || []).map((p, i) => [p, i]).filter(([p]) => !filtering || p.type === type);

  return (
    <div className="fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mono text-mute">Projects</p>
          <h1 className="font-display text-3xl sm:text-4xl tracking-tight mt-2">Selected projects</h1>
          <p className="text-silver mt-2 text-[15px] max-w-xl">These appear in “05 / Selected projects” on the home page. Add your work with a link and a preview, set the category, and choose the order.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setEditing({})}>+ Add project</button>
      </div>

      {list?.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {[['all', 'All'], ...PROJECT_TYPES].map(([k, l]) => (
            <button key={k} type="button" onClick={() => setType(k)} aria-pressed={type === k}
              className={`h-9 px-3.5 rounded-xl border text-[13px] ${type === k ? 'border-indigo bg-indigo/15 text-ink' : 'border-line text-silver hover:bg-[var(--hover)]'}`}>
              {l} <span className="text-mute">{k === 'all' ? list.length : counts[k] || 0}</span>
            </button>
          ))}
        </div>
      )}

      <div className="mt-6">
        {!list ? <Spinner /> : list.length === 0 ? <Empty>No projects yet. Add your first project and it will show on the home page.</Empty>
          : shown.length === 0 ? <Empty>No {TYPE_LABEL[type]} projects yet.</Empty> : (
          <ul className="grid gap-3">
            {shown.map(([p, i]) => (
              <li key={p.id} className={`card p-3 sm:p-4 flex flex-wrap items-center gap-x-5 gap-y-3 ${p.active ? '' : 'opacity-60'}`}>
                {!filtering && (
                  <div className="flex flex-col -my-1">
                    <button className="icon-btn !h-7" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${p.title} up`}><Chevron d="M6 15l6-6 6 6" /></button>
                    <button className="icon-btn !h-7" onClick={() => move(i, 1)} disabled={i === list.length - 1} aria-label={`Move ${p.title} down`}><Chevron d="M6 9l6 6 6-6" /></button>
                  </div>
                )}
                <button type="button" onClick={() => setEditing(p)} className="w-36 sm:w-44 shrink-0" aria-label={`Edit ${p.title}`}>
                  <ProjectPreview p={p} className="rounded-xl overflow-hidden border border-line aspect-[16/10] pointer-events-none" />
                </button>
                <div className="min-w-0 flex-1 basis-48">
                  <p className="font-medium flex flex-wrap items-center gap-2">{p.title}<span className="tag">{TYPE_LABEL[p.type] || p.type}</span></p>
                  <p className="text-[13px] text-mute mt-1 truncate">{p.subtitle || 'No short line'}</p>
                  <p className="text-[13px] mt-1 truncate">
                    {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="text-indigo hover:underline">{hostOf(p.url)} ↗</a> : <span className="text-mute">No link: opens a larger preview</span>}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 ml-auto">
                  <label className="flex items-center gap-2 text-[13px] text-silver">Home<Switch checked={p.showOnHome} onChange={(v) => patch(p, { showOnHome: v }, v ? 'Shown on the home page' : 'Removed from the home page')} label={`Show ${p.title} on the home page`} /></label>
                  <label className="flex items-center gap-2 text-[13px] text-silver">{p.active ? 'Live' : 'Hidden'}<Switch checked={p.active} onChange={(v) => patch(p, { active: v }, v ? 'Project is now visible' : 'Project hidden from the website')} label={`Show ${p.title} on the website`} /></label>
                  <button className="btn btn-ghost !h-9" onClick={() => setEditing(p)}>Edit</button>
                  <button className="icon-btn" onClick={() => setDeleting(p)} aria-label={`Delete ${p.title}`}><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16 M10 11v6 M14 11v6 M6 7l1 13h10l1-13 M9 7V4h6v3" /></svg></button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {filtering && list?.length > 0 && <p className="text-[12.5px] text-mute mt-3">Choose “All” to change the order.</p>}
      </div>

      {editing && <Modal side title="Project editor" onClose={() => setEditing(null)}><ProjectEditor initial={editing} onSave={save} onCancel={() => setEditing(null)} /></Modal>}
      {deleting && (
        <Confirm title={`Delete “${deleting.title}”?`} text="It will be removed from the website immediately. To keep it for later, hide it instead." onClose={() => setDeleting(null)}
          onConfirm={async () => { await Api.remove(deleting.id); setList((l) => l.filter((x) => x.id !== deleting.id)); toast('Project deleted'); }} />
      )}
    </div>
  );
}
