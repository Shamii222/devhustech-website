import { Link } from '../lib/router.jsx';
import ServiceIcon from './ServiceIcon.jsx';
import PriceTag from './PriceTag.jsx';
import { useServices } from '../lib/services.jsx';

const quoteLink = (s, billing) => `/quote?service=${encodeURIComponent(s.id)}&billing=${billing === 'oneTime' ? 'one-time' : 'monthly'}`;

// Full card used on the Services page: description, features, price for the chosen billing.
export function ServiceCard({ s }) {
  const { billing } = useServices();
  const hi = s.highlighted;
  return (
    <article className={`card p-7 sm:p-8 flex flex-col rise ${hi ? 'border-indigo/60 bg-gradient-to-b from-indigo/15 to-transparent' : ''}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-indigo/25 to-blue/10 border border-line text-silver"><ServiceIcon name={s.icon} /></span>
        <div className="flex flex-wrap justify-end gap-2">
          {s.tag && <span className="tag">{s.tag}</span>}
          {s.badge && <span className="tag !border-indigo/60 !text-ink">{s.badge}</span>}
        </div>
      </div>
      <h2 className="font-display text-2xl tracking-tight mt-7">{s.title}</h2>
      {s.summary && <p className="text-silver mt-2 leading-relaxed">{s.summary}</p>}
      <div className="mt-7 pt-6 border-t border-line"><PriceTag service={s} billing={billing} /></div>
      {s.description && <p className="text-silver/80 mt-6 text-[15px] leading-relaxed">{s.description}</p>}
      {s.features?.length > 0 && (
        <ul className="mt-6 grid gap-2.5 text-[15px]">
          {s.features.map((f, i) => <li key={i} className="flex gap-3"><span className="text-indigo">✓</span><span>{f}</span></li>)}
        </ul>
      )}
      <div className="mt-auto pt-9"><Link to={quoteLink(s, billing)} className={`btn ${hi ? 'btn-grad btn-primary' : 'btn-ghost'}`}>Get a quote →</Link></div>
    </article>
  );
}

// Compact card for the home page grid.
export function ServiceTile({ s }) {
  const { billing } = useServices();
  return (
    <Link to={quoteLink(s, billing)} className="card card-hover p-7 rise flex flex-col" data-tilt>
      <div className="flex items-center justify-between gap-3">
        <span className="w-11 h-11 rounded-xl grid place-items-center bg-gradient-to-br from-indigo/25 to-blue/10 border border-line text-silver"><ServiceIcon name={s.icon} /></span>
        {(s.badge || s.tag) && <span className="tag">{s.badge || s.tag}</span>}
      </div>
      <h3 className="font-display text-[22px] tracking-tight mt-8">{s.title}</h3>
      <p className="text-silver/80 mt-3 text-[15px] leading-relaxed">{s.summary}</p>
      <div className="mt-auto pt-7"><PriceTag service={s} billing={billing} size="sm" /></div>
    </Link>
  );
}
