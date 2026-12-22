import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../lib/settings.jsx';

// Seasonal decorations switched on from the admin dashboard: falling snow, a string of lights and a small banner.
function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = ref.current, x = c.getContext('2d');
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; };
    resize();
    const n = innerWidth < 700 ? 45 : 90;
    const flakes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: (0.8 + Math.random() * 2.4) * dpr, v: (0.25 + Math.random() * 0.8) * dpr, d: Math.random() * Math.PI * 2, o: 0.35 + Math.random() * 0.55 }));
    const tick = () => {
      x.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v; f.d += 0.01; f.x += Math.sin(f.d) * 0.35 * dpr;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        x.globalAlpha = f.o; x.fillStyle = '#ffffff';
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, Math.PI * 2); x.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="decor-snow" aria-hidden="true" />;
}

function Lights() {
  const colors = ['#ff4d6d', '#ffd166', '#06d6a0', '#4cc9f0', '#b39cff'];
  const count = 28;
  return (
    <div className="decor-lights" aria-hidden="true">
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="decor-wire"><path d="M0 4 Q 18 22 36 4 T 72 4 T 108 4 T 144 4 T 180 4 T 216 4 T 252 4 T 288 4 T 324 4 T 360 4 T 396 4 T 432 4 T 468 4 T 504 4 T 540 4 T 576 4 T 612 4 T 648 4 T 684 4 T 720 4 T 756 4 T 792 4 T 828 4 T 864 4 T 900 4 T 936 4 T 972 4 T 1008 4" fill="none" stroke="#2b2f3d" strokeWidth="2" /></svg>
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="bulb" style={{ left: `${(i + 0.5) * (100 / count)}%`, '--c': colors[i % colors.length], animationDelay: `${(i % 5) * 0.35}s` }} />
      ))}
    </div>
  );
}

export default function Decor() {
  const { settings } = useSettings();
  const d = settings.decor;
  const [hideBanner, setHideBanner] = useState(false);
  if (!d.christmas) return null;
  return (
    <>
      {d.snow && <Snow />}
      {d.lights && <Lights />}
      {d.banner && !hideBanner && (
        <div className="decor-banner" role="note">
          <span aria-hidden="true">🎄</span><span>{d.banner}</span>
          <button onClick={() => setHideBanner(true)} aria-label="Hide message">✕</button>
        </div>
      )}
    </>
  );
}
