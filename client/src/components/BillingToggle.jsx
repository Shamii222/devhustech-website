import { useLayoutEffect, useRef, useState } from 'react';
import { useServices } from '../lib/services.jsx';

const OPTIONS = [
  { id: 'monthly', label: 'Per month' },
  { id: 'oneTime', label: 'One time' },
];

// Segmented switch: Per month / One time. Prices on every service card follow it.
export default function BillingToggle({ className = '' }) {
  const { billing, setBilling } = useServices();
  const refs = useRef({});
  const [thumb, setThumb] = useState({ left: 4, width: 0 });
  useLayoutEffect(() => {
    const place = () => { const el = refs.current[billing]; if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth }); };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [billing]);
  return (
    <div className={`seg ${className}`} role="group" aria-label="Billing">
      <span className="thumb" style={{ left: thumb.left, width: thumb.width }} aria-hidden="true" />
      {OPTIONS.map((o) => (
        <button key={o.id} ref={(el) => { refs.current[o.id] = el; }} type="button" aria-pressed={billing === o.id} onClick={() => setBilling(o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
