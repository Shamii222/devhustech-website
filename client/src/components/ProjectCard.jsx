import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MOCKS } from '../data/mocks.js';
import { hostOf, previewOf, TYPE_LABEL } from '../lib/projects.js';

const Arrow = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
);

// Preview box: uploaded image, live-site screenshot (retries while the screenshot service is still rendering), or built-in design.
export function ProjectPreview({ p, className = '' }) {
  const pv = previewOf(p);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState('loading'); // loading | ok | failed
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { setAttempt(0); setState('loading'); }, [pv.src]);

  if (pv.kind === 'mock' && MOCKS[pv.key]) {
    return <div className={`${className} [&>div]:h-full`} dangerouslySetInnerHTML={{ __html: MOCKS[pv.key] }} />;
  }
  const fallback = (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-indigo/25 via-bg-2 to-blue/15 p-6 text-center">
      <div><p className="font-display text-2xl tracking-tight">{p.title}</p>{p.url && <p className="mono text-mute mt-2">{hostOf(p.url)}</p>}</div>
    </div>
  );
  if (pv.kind === 'none') return <div className={`${className} relative`}>{fallback}</div>;

  const src = pv.kind === 'shot' && attempt ? `${pv.src}&r=${attempt}` : pv.src;
  return (
    <div className={`${className} relative bg-bg-2`}>
      {state !== 'ok' && (state === 'failed' ? fallback : <div className="absolute inset-0 skel" />)}
      <img
        src={src} alt={`${p.title} preview`} loading="lazy" decoding="async"
        className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
          // the screenshot service answers with a 400x300 "generating" image the first time a site is requested
          if (pv.kind === 'shot' && w === 400 && h === 300) {
            if (attempt < 6) timer.current = setTimeout(() => setAttempt((a) => a + 1), 3500);
            else setState('failed');
            return;
          }
          setState('ok');
        }}
        onError={() => setState('failed')}
      />
    </div>
  );
}

function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[90] grid place-items-center p-4 bg-black/60 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={p.title} className="card w-full max-w-4xl max-h-[92vh] overflow-y-auto route-fade">
        <ProjectPreview p={p} className="m-3 rounded-2xl overflow-hidden border border-line aspect-[16/10]" />
        <div className="px-6 pb-6 pt-3 grid gap-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="mono text-mute">{p.subtitle}</p><h3 className="font-display text-3xl tracking-tight mt-2">{p.title}</h3></div>
            <span className="tag">{TYPE_LABEL[p.type] || p.type}</span>
          </div>
          {p.description && <p className="text-silver/85 max-w-2xl">{p.description}</p>}
          <div className="flex flex-wrap gap-3 mt-2">
            {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Visit website <Arrow /></a>}
            <button type="button" className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// A showcase card. With a link it opens the live website in a new tab; without one it opens a larger preview.
export default function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false);
  const body = (
    <>
      <ProjectPreview p={p} className="m-3 rounded-2xl overflow-hidden border border-line aspect-[16/10] pointer-events-none" />
      <div className="px-6 pb-6 pt-3 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="mono text-mute">{String(index + 1).padStart(2, '0')} / {p.subtitle || TYPE_LABEL[p.type]}</p>
          <h3 className="font-display text-2xl tracking-tight mt-2 flex items-center gap-2">{p.title}<span className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition duration-300 text-indigo"><Arrow /></span></h3>
          {p.url && <p className="text-[13px] text-mute mt-1">{hostOf(p.url)}</p>}
        </div>
        <span className="tag">{TYPE_LABEL[p.type] || p.type}</span>
      </div>
    </>
  );
  const cls = 'group block text-left w-full card card-hover overflow-hidden rise cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo';
  return p.url ? (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className={cls} data-tilt aria-label={`${p.title}: open website in a new tab`}>{body}</a>
  ) : (
    <>
      <button type="button" className={cls} data-tilt onClick={() => setOpen(true)} aria-label={`${p.title}: open preview`}>{body}</button>
      {open && <ProjectModal p={p} onClose={() => setOpen(false)} />}
    </>
  );
}

export function ProjectSkeleton({ count = 4 }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className="card overflow-hidden" aria-hidden="true">
      <div className="m-3 rounded-2xl aspect-[16/10] skel" />
      <div className="px-6 pb-6 pt-3"><div className="skel h-3 w-1/3 rounded" /><div className="skel h-6 w-1/2 rounded-md mt-3" /></div>
    </div>
  ));
}
