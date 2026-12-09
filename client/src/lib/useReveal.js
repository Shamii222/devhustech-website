import { useEffect } from 'react';

// Adds .in to .split / .rise elements as they scroll into view. Re-scans when `dep` changes (route, data).
export default function useReveal(...deps) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.1 }
    );
    const scan = () => document.querySelectorAll('.split:not(.in), .rise:not(.in)').forEach((el) => io.observe(el));
    scan();
    const t = setTimeout(scan, 120);
    return () => { clearTimeout(t); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
