import { priceFor } from '../lib/price.js';
import { useSettings } from '../lib/settings.jsx';

export default function PriceTag({ service, billing, size = 'lg' }) {
  const { discountFor } = useSettings();
  const p = priceFor(service, billing, discountFor(service));
  const big = size === 'lg' ? 'text-[34px] sm:text-[40px]' : 'text-[24px]';
  return (
    <div key={billing} className="price-swap" aria-live="polite">
      {p.state === 'price' ? (
        <>
          {(p.prefix || p.discount > 0) && (
            <span className="flex items-center gap-2 mb-1.5">
              {p.prefix && <span className="mono text-mute">{p.prefix}</span>}
              {p.discount > 0 && <span className="offer-chip">−{p.discount}% offer</span>}
            </span>
          )}
          {p.was && <span className="block text-mute line-through text-[15px] mb-0.5" aria-label={`Was ${p.was}`}>{p.was}</span>}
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
      {p.setup && <span className="block text-[18px] font-bold text-ink mt-2">Setup cost: {p.setup}</span>}
      {p.note && <span className={`block text-[13px] text-mute ${p.setup ? 'mt-1' : 'mt-2'}`}>{p.note}</span>}
    </div>
  );
}
