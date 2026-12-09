// Light / dark theme with a circular reveal (View Transitions API where available).
export const isLight = () => document.documentElement.classList.contains('light');

function apply(light) {
  const root = document.documentElement;
  root.classList.toggle('light', light);
  try { localStorage.setItem('dht-theme', light ? 'light' : 'dark'); } catch { /* ignore */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = light ? '#f5f6fa' : '#07080c';
  window.dispatchEvent(new Event('dht-theme'));
}

export function toggleTheme(fromEl) {
  const next = !isLight();
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduce && fromEl) {
    const r = fromEl.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    document.startViewTransition(() => apply(next)).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  } else {
    root.classList.add('theming');
    apply(next);
    setTimeout(() => root.classList.remove('theming'), 500);
  }
  return next;
}
