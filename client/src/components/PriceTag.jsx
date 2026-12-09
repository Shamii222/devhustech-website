import { priceFor } from '../lib/price.js';

export default function PriceTag({ service, billing, size = 'lg' }) {
  const p = priceFor(service, billing);
  const big = size === 'lg' ? 'text-[34px] sm:text-[40px]' : 'text-[24px]';
  return (
    <div key={billing} className="price-swap" aria-live="polite">
      {p.state === 'price' ? (
        <>
          {p.prefix && <span className="mono text-mute block mb-1.5">{p.prefix}</span>}
          <span className="flex items-baseline flex-wrap gap-x-2">
            <span className={`price ${big}`}>{p.text}</span>
            <span className="text-silver text-[14px]">{p.suffix}</span>
          </span>
        </>
      ) : (
        <>
          <span className="mono text-mute block mb-1.5">{p.state === 'custom' ? 'Priced to scope' : 'Billing'}</span>
          <span className={`price ${big}`}>{p.text}</span>
        </>
      )}
      {p.note && <span className="block text-[13px] text-mute mt-2">{p.note}</span>}
    </div>
  );
}
