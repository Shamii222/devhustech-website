import { useEffect, useState } from 'react';
import { Quotes, Services } from '../lib/api.js';
import { useApp } from '../lib/app.jsx';
import { StatusBadge, Spinner, timeAgo, BILLING_LABEL } from '../components/ui.jsx';

export default function Overview() {
  const { admin, toast } = useApp();
  const [data, setData] = useState(null);
  useEffect(() => {
    Promise.all([Services.list(), Quotes.list({ limit: 5 })])
      .then(([services, q]) => setData({ services, quotes: q.quotes, counts: q.counts || {} }))
      .catch((e) => { toast(e.message, 'bad'); setData({ services: [], quotes: [], counts: {} }); });
  }, [toast]);
  if (!data) return <Spinner />;
  const active = data.services.filter((s) => s.active).length;
  const total = Object.values(data.counts).reduce((a, b) => a + b, 0);
  const stats = [
    ['New quote requests', data.counts.new || 0, '#/quotes?status=new'],
    ['All quote requests', total, '#/quotes'],
    ['Live services', active, '#/services'],
    ['Hidden services', data.services.length - active, '#/services'],
  ];
  return (
    <div className="fade-in">
      <p className="mono text-mute">Overview</p>
      <h1 className="font-display text-3xl sm:text-4xl tracking-tight mt-2">Hello, {admin?.name?.split(' ')[0] || 'there'}.</h1>
      <div className="mt-8 grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        {stats.map(([label, n, href], i) => (
          <a key={label} href={href} className={`card p-5 hover:border-indigo/50 transition-colors ${i === 0 && n > 0 ? 'bg-gradient-to-br from-indigo/20 to-blue/5 !border-indigo/50' : ''}`}>
            <p className="text-[13px] text-silver">{label}</p>
            <p className="font-display text-4xl mt-4 tracking-tight">{n}</p>
          </a>
        ))}
      </div>
      <div className="mt-10 flex items-end justify-between gap-4">
        <h2 className="font-display text-xl">Latest quote requests</h2>
        <a href="#/quotes" className="text-[14px] text-silver hover:text-ink">View all →</a>
      </div>
      <div className="mt-4 card divide-y divide-line overflow-hidden">
        {data.quotes.length === 0 && <p className="p-6 text-silver">No quote requests yet. They appear here as soon as someone submits the form on the website.</p>}
        {data.quotes.map((q) => (
          <a key={q.id} href={`#/quotes?open=${q.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 p-4 sm:px-5 hover:bg-[var(--hover)]">
            <div className="min-w-0 flex-1 basis-56"><p className="font-medium truncate">{q.name}{q.company && <span className="text-mute font-normal"> · {q.company}</span>}</p><p className="text-[13px] text-mute truncate">{q.service || 'Not sure yet'} · {BILLING_LABEL[q.billing]}</p></div>
            <StatusBadge status={q.status} />
            <span className="text-[13px] text-mute w-20 text-right">{timeAgo(q.createdAt)}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
