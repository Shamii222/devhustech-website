import { useEffect, useRef, useState } from 'react';
import { useSettings } from '../lib/settings.jsx';

// Christmas decorations switched on from the admin dashboard:
// a string of glass bulbs along the top, a decorated tree with gifts, hanging baubles, falling snow and a message bar.

const BULB_COLORS = ['#ff3b3b', '#ffb020', '#2bd96b', '#3aa0ff', '#ff5ec4'];

function useWidth() {
  const [w, setW] = useState(() => window.innerWidth);
  useEffect(() => {
    const r = () => setW(window.innerWidth);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  return w;
}

function Snow() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const c = ref.current, x = c.getContext('2d');
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const resize = () => { w = c.width = innerWidth * dpr; h = c.height = innerHeight * dpr; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px'; };
    resize();
    const n = innerWidth < 700 ? 50 : 110;
    const flakes = Array.from({ length: n }, () => {
      const z = Math.random(); // depth: far flakes are small, slow and faint
      return { x: Math.random() * w, y: Math.random() * h, r: (0.6 + z * 2.6) * dpr, v: (0.2 + z * 0.9) * dpr, d: Math.random() * Math.PI * 2, s: 0.004 + Math.random() * 0.012, o: 0.25 + z * 0.6 };
    });
    const tick = () => {
      x.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v; f.d += f.s; f.x += Math.sin(f.d) * 0.45 * dpr;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        const g = x.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, `rgba(255,255,255,${f.o})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g;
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

// A sagging wire with glass C9 bulbs, hung in swags across the top of the screen.
function Lights() {
  const w = useWidth();
  const small = w < 640;
  const swags = Math.max(2, Math.round(w / (small ? 125 : 175)));
  const seg = w / swags, sag = small ? 14 : 20, top = 1, per = small ? 4 : 5;
  let d = `M0 ${top}`;
  const bulbs = [];
  for (let i = 0; i < swags; i += 1) {
    const x0 = i * seg;
    d += ` Q ${x0 + seg / 2} ${top + sag * 2} ${x0 + seg} ${top}`;
    for (let j = 0; j < per; j += 1) {
      const t = (j + 0.5) / per;
      const angle = (Math.atan((4 * sag * (1 - 2 * t)) / seg) * 180) / Math.PI;
      bulbs.push({ x: x0 + seg * t, y: top + 4 * sag * t * (1 - t), a: angle, c: BULB_COLORS[(i * per + j) % BULB_COLORS.length], k: i * per + j });
    }
  }
  return (
    <div className="decor-lights" aria-hidden="true">
      <svg width={w} height={sag + 6} className="decor-wire"><path d={d} fill="none" stroke="#17301f" strokeWidth="2.4" strokeLinecap="round" /><path d={d} fill="none" stroke="#2f5a3b" strokeWidth="0.8" transform="translate(0,-0.6)" /></svg>
      {bulbs.map((b) => (
        <span key={b.k} className="c9" style={{ left: b.x, top: b.y, '--c': b.c, '--r': `${b.a}deg`, '--dl': `${(b.k * 0.37) % 2.6}s`, '--du': `${1.8 + (b.k % 4) * 0.45}s` }}>
          <i className="c9-socket" /><b className="c9-glass" />
        </span>
      ))}
    </div>
  );
}

// A decorated tree with star, tinsel, baubles, twinkling lights and gifts.
function Tree() {
  const lights = [[86, 66], [112, 74], [100, 84], [74, 106], [96, 112], [122, 102], [140, 126], [64, 136], [110, 138], [50, 176], [78, 184], [104, 172], [132, 186], [156, 172], [88, 150], [128, 152]];
  const baubles = [[90, 76, 5, 'r'], [116, 90, 5, 'g'], [72, 120, 6, 'b'], [130, 114, 6, 'r'], [100, 134, 6, 'g'], [58, 172, 7, 'g'], [86, 162, 6, 'r'], [120, 178, 7, 'b'], [150, 182, 6, 'r'], [142, 150, 6, 's'], [66, 150, 5, 's']];
  return (
    <div className="decor-tree">
      <svg viewBox="0 0 200 252" width="100%" height="100%">
        <defs>
          <linearGradient id="dt-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3fa463" /><stop offset=".55" stopColor="#1f7a42" /><stop offset="1" stopColor="#0f4a28" /></linearGradient>
          <radialGradient id="dt-r" cx=".35" cy=".3"><stop offset="0" stopColor="#ffb3b3" /><stop offset=".35" stopColor="#e3262f" /><stop offset="1" stopColor="#7a0d14" /></radialGradient>
          <radialGradient id="dt-g" cx=".35" cy=".3"><stop offset="0" stopColor="#fff2b8" /><stop offset=".4" stopColor="#e7b622" /><stop offset="1" stopColor="#8a5a07" /></radialGradient>
          <radialGradient id="dt-b" cx=".35" cy=".3"><stop offset="0" stopColor="#c9e4ff" /><stop offset=".4" stopColor="#2f7fe0" /><stop offset="1" stopColor="#0d2f6b" /></radialGradient>
          <radialGradient id="dt-s" cx=".35" cy=".3"><stop offset="0" stopColor="#ffffff" /><stop offset=".45" stopColor="#c3c9d6" /><stop offset="1" stopColor="#5b6375" /></radialGradient>
          <radialGradient id="dt-glow"><stop offset="0" stopColor="#fff6c4" stopOpacity=".95" /><stop offset=".4" stopColor="#ffd34d" stopOpacity=".45" /><stop offset="1" stopColor="#ffd34d" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx="100" cy="242" rx="96" ry="9" fill="#eef4ff" opacity=".9" />
        <rect x="91" y="194" width="18" height="26" rx="2" fill="#6b3f22" />
        <rect x="91" y="194" width="7" height="26" fill="#8a5631" />
        <path d="M100 100 L174 198 Q158 190 143 200 Q121 190 100 201 Q79 190 57 200 Q42 190 26 198 Z" fill="url(#dt-leaf)" />
        <path d="M100 58 L156 146 Q143 139 130 148 Q115 139 100 148 Q85 139 70 148 Q57 139 44 146 Z" fill="url(#dt-leaf)" />
        <path d="M100 30 L136 96 Q126 90 117 98 Q108 90 100 98 Q92 90 83 98 Q74 90 64 96 Z" fill="url(#dt-leaf)" />
        <path d="M100 30 L136 96 Q126 90 117 98 L100 60 Z M100 58 L156 146 Q143 139 130 148 L100 100 Z M100 100 L174 198 Q158 190 143 200 L100 140 Z" fill="#000" opacity=".16" />
        <g fill="none" stroke="#f3c64a" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 4.2">
          <path d="M72 82 Q100 96 130 80" /><path d="M54 128 Q100 150 148 122" /><path d="M38 184 Q100 206 166 170" />
        </g>
        {baubles.map(([x, y, r, c], i) => (
          <g key={i}>
            <rect x={x - 1.6} y={y - r - 2.2} width="3.2" height="2.6" rx=".6" fill="#d9b44a" />
            <circle cx={x} cy={y} r={r} fill={`url(#dt-${c})`} />
            <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.18} fill="#fff" opacity=".8" />
          </g>
        ))}
        {lights.map(([x, y], i) => <circle key={i} className="tw" cx={x} cy={y} r="2.1" fill={BULB_COLORS[i % BULB_COLORS.length]} style={{ animationDelay: `${(i * 0.31) % 2}s` }} />)}
        <g transform="translate(52 206)"><rect width="38" height="32" rx="2" fill="#c81e2c" /><rect x="16" width="6" height="32" fill="#f3c64a" /><rect y="10" width="38" height="5" fill="#f3c64a" /><path d="M19 0 C10 -10 4 -2 19 0 C34 -2 28 -10 19 0" fill="#f3c64a" /></g>
        <g transform="translate(110 214)"><rect width="36" height="25" rx="2" fill="#2563c9" /><rect x="15" width="6" height="25" fill="#e5e9f2" /><path d="M18 0 C10 -8 5 -1 18 0 C31 -1 26 -8 18 0" fill="#e5e9f2" /></g>
        <g transform="translate(144 224)"><rect width="22" height="15" rx="1.5" fill="#1f8a4c" /><rect x="9" width="4" height="15" fill="#e3262f" /></g>
        <circle className="star-glow" cx="100" cy="27" r="22" fill="url(#dt-glow)" />
        <path className="star" d="M100 11 L104.4 22.6 L116.8 23.2 L107.1 31 L110.4 43 L100 36.2 L89.6 43 L92.9 31 L83.2 23.2 L95.6 22.6 Z" fill="#ffd34d" stroke="#fff3b0" strokeWidth="1" />
      </svg>
    </div>
  );
}

// Glass baubles hanging on ribbons at the screen edges (large screens only, outside the content).
function Baubles() {
  const w = useWidth();
  if (w < 1100) return null;
  const items = [
    { side: 'left', x: 3, len: 120, c: 'r', dl: '0s' },
    { side: 'right', x: 3, len: 160, c: 'g', dl: '.8s' },
  ];
  return items.map((b) => (
    <div key={b.side} className="decor-bauble" style={{ [b.side]: b.x, height: b.len, animationDelay: b.dl }} aria-hidden="true">
      <svg viewBox="0 0 30 34" width="20" height="23"><defs><radialGradient id={`bb-${b.side}`} cx=".35" cy=".35"><stop offset="0" stopColor="#fff" /><stop offset=".3" stopColor={b.c === 'r' ? '#ff4a52' : '#f3c64a'} /><stop offset="1" stopColor={b.c === 'r' ? '#6b0a10' : '#7a4c06'} /></radialGradient></defs><rect x="11" y="0" width="8" height="5" rx="1.2" fill="#d9b44a" /><circle cx="15" cy="19" r="14" fill={`url(#bb-${b.side})`} /><path d="M3 17 Q15 23 27 17" stroke="#fff" strokeOpacity=".55" strokeWidth="1.2" fill="none" /><ellipse cx="10" cy="13" rx="3.5" ry="2.2" fill="#fff" opacity=".75" /></svg>
    </div>
  ));
}

// A friendly snowman with hat, scarf and a waving arm, standing next to the tree.
function Snowman() {
  return (
    <div className="decor-snowman">
      <svg viewBox="0 0 120 170" width="100%" height="100%">
        <defs>
          <radialGradient id="sm-snow" cx=".38" cy=".32" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".65" stopColor="#e9f0fb" /><stop offset="1" stopColor="#b9c7dd" /></radialGradient>
          <linearGradient id="sm-scarf" x1="0" x2="1"><stop offset="0" stopColor="#e3262f" /><stop offset="1" stopColor="#a8141c" /></linearGradient>
        </defs>
        <ellipse cx="60" cy="163" rx="56" ry="7" fill="#eef4ff" opacity=".9" />
        <g className="sm-arm-l"><path d="M38 86 L10 70 M18 75 L12 64 M18 75 L6 78" stroke="#6b3f22" strokeWidth="3" strokeLinecap="round" fill="none" /></g>
        <path d="M82 86 L110 96 M102 93 L112 86 M102 93 L110 104" stroke="#6b3f22" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="60" cy="128" r="34" fill="url(#sm-snow)" />
        <circle cx="60" cy="82" r="25" fill="url(#sm-snow)" />
        <circle cx="60" cy="44" r="19" fill="url(#sm-snow)" />
        <circle cx="60" cy="76" r="2.6" fill="#1b1f2a" /><circle cx="60" cy="88" r="2.6" fill="#1b1f2a" /><circle cx="60" cy="117" r="3" fill="#1b1f2a" /><circle cx="60" cy="131" r="3" fill="#1b1f2a" />
        <path d="M40 60 Q60 70 80 60 L80 67 Q60 77 40 67 Z" fill="url(#sm-scarf)" />
        <path d="M70 64 L76 92 L66 92 L63 66 Z" fill="url(#sm-scarf)" />
        <path d="M66 86 L76 86 M66 90 L76 90" stroke="#fff" strokeWidth="1.4" opacity=".8" />
        <path d="M46 62 L48 68 M54 64 L55 71 M62 65 L62 72 M70 64 L69 71" stroke="#fff" strokeWidth="1.6" opacity=".75" />
        <circle cx="53" cy="40" r="2.4" fill="#1b1f2a" /><circle cx="67" cy="40" r="2.4" fill="#1b1f2a" />
        <circle cx="52.3" cy="39.2" r=".8" fill="#fff" /><circle cx="66.3" cy="39.2" r=".8" fill="#fff" />
        <path d="M60 45 L76 49 L60 49 Z" fill="#ff8a1f" />
        <circle cx="50" cy="48" r="3" fill="#ff9aa8" opacity=".55" /><circle cx="70" cy="48" r="3" fill="#ff9aa8" opacity=".55" />
        <path d="M52 53 Q60 58 68 53" stroke="#1b1f2a" strokeWidth="1.6" strokeLinecap="round" fill="none" strokeDasharray="0.1 3.4" />
        <rect x="40" y="27" width="40" height="5" rx="2" fill="#1b1f2a" />
        <rect x="47" y="6" width="26" height="23" rx="2" fill="#232838" />
        <rect x="47" y="21" width="26" height="5" fill="#e3262f" />
        <circle cx="74" cy="23" r="3" fill="#2bd96b" /><circle cx="77" cy="20" r="2.4" fill="#2bd96b" /><circle cx="76" cy="25" r="1.6" fill="#e3262f" />
      </svg>
    </div>
  );
}

// A festive greeting card at the bottom of the screen (text from the admin). Closes itself after a while.
function Greeting({ text }) {
  const [open, setOpen] = useState(() => { try { return sessionStorage.getItem('dht-greet') !== text; } catch { return true; } });
  const close = () => { setOpen(false); try { sessionStorage.setItem('dht-greet', text); } catch { /* ignore */ } };
  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(close, 15000);
    return () => clearTimeout(t);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!open) return null;
  return (
    <div className="greet" role="note">
      <svg className="greet-holly" viewBox="0 0 48 40" width="44" height="37" aria-hidden="true">
        <path d="M24 20 C14 4 4 10 2 4 C8 12 2 18 8 22 C10 16 18 22 24 20 Z" fill="#1f8a4c" />
        <path d="M24 20 C34 4 44 10 46 4 C40 12 46 18 40 22 C38 16 30 22 24 20 Z" fill="#2aa55d" />
        <circle cx="20" cy="22" r="4.5" fill="#e3262f" /><circle cx="28" cy="22" r="4.5" fill="#c81e2c" /><circle cx="24" cy="27" r="4.5" fill="#e3262f" />
        <circle cx="18.6" cy="20.6" r="1.3" fill="#fff" opacity=".8" /><circle cx="22.6" cy="25.6" r="1.3" fill="#fff" opacity=".8" />
      </svg>
      <div className="min-w-0">
        <p className="greet-kicker">Season's greetings</p>
        <p className="greet-text">{text}</p>
      </div>
      <button onClick={close} aria-label="Close greeting">✕</button>
      <i className="greet-spark s1" /><i className="greet-spark s2" /><i className="greet-spark s3" />
    </div>
  );
}

export default function Decor() {
  const { settings } = useSettings();
  const d = settings.decor;
  if (!d.christmas) return null;
  return (
    <>
      {d.snow && <Snow />}
      {d.lights && <Lights />}
      <div className="decor-scene" aria-hidden="true"><Snowman /><Tree /></div>
      <Baubles />
      {d.banner && <Greeting text={d.banner} />}
    </>
  );
}
