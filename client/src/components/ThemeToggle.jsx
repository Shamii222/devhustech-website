import { useEffect, useRef, useState } from 'react';
import { isLight, toggleTheme } from '../lib/theme.js';

export default function ThemeToggle() {
  const ref = useRef(null);
  const [light, setLight] = useState(isLight);
  useEffect(() => {
    const on = () => setLight(isLight());
    window.addEventListener('dht-theme', on);
    return () => window.removeEventListener('dht-theme', on);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      onClick={() => toggleTheme(ref.current)}
      className="theme-btn w-11 h-11 sm:w-12 sm:h-12 rounded-full grid place-items-center hover:bg-[var(--hover)] text-silver"
      aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
      title="Switch theme"
    >
      <svg className="i-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
      <svg className="i-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></svg>
    </button>
  );
}
