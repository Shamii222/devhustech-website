import { useEffect, useRef, useState } from 'react';
import { MOCKS } from '../data/mocks.js';
import { hostOf, previewOf } from '../lib/projects.js';

// The concept designs are drawn for a ~600px card; scale them down to fit small thumbnails exactly.
function Mock({ html, className }) {
  const ref = useRef();
  const [k, setK] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setK(e.contentRect.width / 600));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className={`${className} relative`}>
      <div className="absolute left-0 top-0 [&>div]:h-full" style={{ width: 600, height: 375, transform: `scale(${k})`, transformOrigin: '0 0' }} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

// Same preview logic as the website card: uploaded image, live-site screenshot, or built-in concept design.
export default function ProjectPreview({ p, className = '' }) {
  const pv = previewOf(p);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState('loading');
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { clearTimeout(timer.current); setAttempt(0); setState('loading'); }, [pv.src]);

  if (pv.kind === 'mock' && MOCKS[pv.key]) return <Mock html={MOCKS[pv.key]} className={className} />;
  const fallback = (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-indigo/25 via-bg-2 to-blue/15 p-3 text-center">
      <div><p className="font-display text-[15px] leading-tight">{p.title || 'Project'}</p>{p.url && <p className="text-[11px] text-mute mt-1">{hostOf(p.url)}</p>}</div>
    </div>
  );
  if (pv.kind === 'none') return <div className={`${className} relative`}>{fallback}</div>;
  const src = pv.kind === 'shot' && attempt ? `${pv.src}&r=${attempt}` : pv.src;
  return (
    <div className={`${className} relative bg-bg-2`}>
      {state !== 'ok' && (state === 'failed' ? fallback : <div className="absolute inset-0 grid place-items-center text-[11px] text-mute animate-pulse">{pv.kind === 'shot' ? 'Capturing site…' : 'Loading…'}</div>)}
      <img src={src} alt="" loading="lazy" className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
        onLoad={(e) => {
          const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
          if (pv.kind === 'shot' && w === 400 && h === 300) { // screenshot still being generated
            if (attempt < 6) timer.current = setTimeout(() => setAttempt((a) => a + 1), 3500); else setState('failed');
            return;
          }
          setState('ok');
        }}
        onError={() => setState('failed')} />
    </div>
  );
}
