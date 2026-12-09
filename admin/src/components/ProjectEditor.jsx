import { useRef, useState } from 'react';
import { Switch } from './ui.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import { hostOf, PROJECT_TYPES, TYPE_LABEL } from '../lib/projects.js';

export const blankProject = { title: '', subtitle: '', type: 'single', description: '', url: '', previewMode: 'auto', mock: '', image: '', hasImage: false, showOnHome: true, active: true };

// Shrink an uploaded screenshot in the browser (max 1600px wide, WebP/JPEG) so it saves fast and loads fast on the website.
async function shrinkImage(file) {
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) throw new Error('Please choose a PNG, JPG or WebP image.');
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / bmp.width);
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  let url = c.toDataURL('image/webp', 0.82);
  if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.82); // Safari without WebP encoding
  if (url.length > 2.4 * 1024 * 1024) url = c.toDataURL('image/jpeg', 0.66);
  if (url.length > 2.4 * 1024 * 1024) throw new Error('That image is too large. Try a smaller screenshot.');
  return url;
}

const MODES = [
  ['auto', 'From website link', 'A screenshot of the live site is taken automatically.'],
  ['image', 'Upload image', 'Use your own screenshot or mockup (best quality).'],
  ['design', 'Built-in design', 'Keep the starter concept design.'],
];

export default function ProjectEditor({ initial, onSave, onCancel }) {
  const [p, setP] = useState(() => ({ ...blankProject, ...initial, image: initial?.image || '' }));
  const [imgChanged, setImgChanged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const file = useRef();
  const set = (k) => (v) => setP((x) => ({ ...x, [k]: v?.target ? v.target.value : v }));
  const url = p.url.trim() && !/^https?:\/\//i.test(p.url.trim()) ? `https://${p.url.trim()}` : p.url.trim();
  const view = { ...p, url };

  const pick = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try { const data = await shrinkImage(f); setP((x) => ({ ...x, image: data, hasImage: true, previewMode: 'image' })); setImgChanged(true); setError(''); }
    catch (err) { setError(err.message); }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!p.title.trim()) { setError('Please enter a project name.'); return; }
    if (p.previewMode === 'auto' && !url) { setError('Add the website link, or choose another preview option.'); return; }
    if (p.previewMode === 'image' && !p.hasImage) { setError('Upload a preview image, or choose another preview option.'); return; }
    if (url && !hostOf(url)) { setError('That website link does not look right.'); return; }
    setBusy(true); setError('');
    const { image, hasImage, id, createdAt, updatedAt, order, ...rest } = p;
    const data = { ...rest, url, ...(imgChanged ? { image } : {}) };
    try { await onSave(data); } catch (err) { setError(err.message); setBusy(false); }
  };

  return (
    <form onSubmit={submit} className="min-h-full flex flex-col">
      <div className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line px-5 sm:px-7 h-16 flex items-center justify-between gap-3">
        <h2 className="font-display text-lg truncate">{initial?.id ? `Edit: ${initial.title}` : 'New project'}</h2>
        <div className="flex gap-2">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        </div>
      </div>

      <div className="p-5 sm:p-7 grid gap-8">
        {error && <p className="rounded-xl border border-bad/50 bg-bad/10 px-4 py-2.5 text-[14px]" role="alert">{error}</p>}

        <section className="grid gap-4">
          <p className="mono text-mute">Project</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="field"><label htmlFor="p-title">Project name *</label><input id="p-title" maxLength={80} value={p.title} onChange={set('title')} required /></div>
            <div className="field"><label htmlFor="p-sub">Short line (e.g. “Restaurant website”)</label><input id="p-sub" maxLength={80} value={p.subtitle} onChange={set('subtitle')} /></div>
          </div>
          <div className="field"><label>Category</label>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map(([k, l]) => (
                <button key={k} type="button" onClick={() => set('type')(k)} aria-pressed={p.type === k}
                  className={`h-10 px-4 rounded-xl border text-[14px] ${p.type === k ? 'border-indigo bg-indigo/15 text-ink' : 'border-line text-silver hover:bg-[var(--hover)]'}`}>{l}</button>
              ))}
            </div>
          </div>
          <div className="field"><label htmlFor="p-url">Website link</label><input id="p-url" inputMode="url" placeholder="https://example.co.za" maxLength={500} value={p.url} onChange={set('url')} />
            <p className="hint">Visitors who click the project open this link in a new tab. Leave empty to open a larger preview instead.</p></div>
          <div className="field"><label htmlFor="p-desc">Description (optional)</label><textarea id="p-desc" className="!min-h-[80px]" maxLength={600} value={p.description} onChange={set('description')} /><p className="hint">{p.description.length}/600 · shown in the preview window</p></div>
        </section>

        <section className="grid gap-4">
          <p className="mono text-mute">Preview</p>
          <div className="grid sm:grid-cols-3 gap-2">
            {MODES.filter(([k]) => k !== 'design' || p.mock).map(([k, l, d]) => (
              <button key={k} type="button" onClick={() => set('previewMode')(k)} aria-pressed={p.previewMode === k}
                className={`text-left rounded-xl border p-3 ${p.previewMode === k ? 'border-indigo bg-indigo/10' : 'border-line hover:bg-[var(--hover)]'}`}>
                <span className="block text-[14px] font-medium">{l}</span><span className="block text-[12px] text-mute mt-1">{d}</span>
              </button>
            ))}
          </div>
          {p.previewMode === 'image' && (
            <div className="flex flex-wrap items-center gap-3">
              <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={pick} />
              <button type="button" className="btn btn-ghost" onClick={() => file.current.click()}>{p.hasImage ? 'Replace image' : 'Upload image'}</button>
              {p.hasImage && <button type="button" className="btn btn-ghost" onClick={() => { setP((x) => ({ ...x, image: '', hasImage: false })); setImgChanged(true); }}>Remove image</button>}
              <p className="text-[12.5px] text-mute w-full">Best size: 1600 × 1000 (16:10). PNG, JPG or WebP.</p>
            </div>
          )}
          {p.previewMode === 'auto' && !url && <p className="text-[13px] text-warn">Add the website link above to capture a screenshot.</p>}
          <div>
            <p className="mono text-mute mb-2">Website preview</p>
            <div className="card overflow-hidden max-w-xl">
              <ProjectPreview p={view} className="m-3 rounded-2xl overflow-hidden border border-line aspect-[16/10]" />
              <div className="px-5 pb-5 pt-2 flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0"><p className="mono text-mute">{p.subtitle || TYPE_LABEL[p.type]}</p><p className="font-display text-xl mt-1.5">{p.title || 'Project name'}</p>{url && <p className="text-[12.5px] text-mute mt-0.5">{hostOf(url)}</p>}</div>
                <span className="tag">{TYPE_LABEL[p.type]}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-3">
          <p className="mono text-mute">Visibility</p>
          {[['active', 'Show on the website'], ['showOnHome', 'Show in “Selected projects” on the home page']].map(([k, l]) => (
            <label key={k} className="flex items-center justify-between gap-3 card px-4 py-3 text-[14.5px]">{l}<Switch checked={p[k]} onChange={set(k)} label={l} /></label>
          ))}
        </section>
      </div>
    </form>
  );
}
