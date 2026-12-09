import { useLayoutEffect, useRef } from 'react';

// Sizes one line of text so it exactly fills its container's width.
export default function FitText({ children, className = '' }) {
  const box = useRef(null);
  const word = useRef(null);
  useLayoutEffect(() => {
    const fit = () => {
      const el = word.current, wrap = box.current;
      if (!el || !wrap) return;
      el.style.fontSize = '100px';
      const natural = el.scrollWidth;
      const avail = wrap.clientWidth;
      if (natural > 0) el.style.fontSize = `${(100 * avail) / natural}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="w-full overflow-hidden">
      <span ref={word} className={`fit-word inline-block ${className}`}>{children}</span>
    </div>
  );
}
