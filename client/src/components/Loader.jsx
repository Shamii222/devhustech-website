import { useEffect, useState } from 'react';
import Logo from './Logo.jsx';

// First-load splash: the logo wipes in, then the page appears.
export default function Loader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => {
      setGone(true);
      window.__dhtLoaderDone = true; // the 3D logo waits for this, so its setup never competes with the splash
      window.dispatchEvent(new Event('dht-loader-done'));
    }, reduce ? 0 : 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="fixed inset-0 z-[100] bg-bg grid place-items-center transition-[opacity,visibility] duration-700" style={{ opacity: gone ? 0 : 1, visibility: gone ? 'hidden' : 'visible' }} aria-hidden={gone}>
      <Logo className="w-40 sm:w-48 block" reveal />
    </div>
  );
}
