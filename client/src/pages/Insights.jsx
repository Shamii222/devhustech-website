import { Link, useRouter } from '../lib/router.jsx';
import Split from '../components/Split.jsx';
import { INSIGHTS, findInsight } from '../data/insights.js';
import NotFound from './NotFound.jsx';

const fmt = (d) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' });

export function InsightsList() {
  return (
    <>
      <section className="px-5 md:px-10 pt-36 md:pt-40 pb-10 md:pb-12">
        <p className="mono text-silver eyebrow mb-7 rise">Insights</p>
        <Split as="h1" className="display d-xl max-w-[16ch]">Straight answers about websites.</Split>
        <p className="mt-7 text-[16px] md:text-[17px] text-silver/90 max-w-2xl rise">Short guides on costs, payments, SEO and running a website in South Africa, written by the DevHusTech team.</p>
      </section>
      <section className="px-5 md:px-10 pb-16 md:pb-20">
        <div className="grid md:grid-cols-2 gap-4">
          {INSIGHTS.map((a) => (
            <Link key={a.slug} to={`/insights/${a.slug}`} className="card card-hover p-7 md:p-8 block rise">
              <p className="mono text-mute">{fmt(a.date)} · {a.readMins} min read</p>
              <h2 className="display d-md mt-5">{a.title}</h2>
              <p className="text-silver/80 mt-4">{a.excerpt}</p>
              <span className="inline-block mt-6 text-indigo">Read guide →</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function InsightArticle({ slug }) {
  const { navigate } = useRouter();
  const a = findInsight(slug);
  if (!a) return <NotFound />;
  // keep internal links in the article inside the app (no full page reload)
  const onBodyClick = (e) => {
    const el = e.target.closest && e.target.closest('a[href^="/"]');
    if (!el || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(el.getAttribute('href'));
  };
  const more = INSIGHTS.filter((x) => x.slug !== slug).slice(0, 2);
  return (
    <>
      <article className="px-5 md:px-10 pt-36 md:pt-40 pb-12">
        <div className="max-w-3xl mx-auto">
          <p className="mono text-silver eyebrow mb-7 rise"><Link to="/insights" className="hover:text-ink">Insights</Link> · {a.readMins} min read</p>
          <h1 className="display d-lg rise">{a.title}</h1>
          <p className="mono text-mute mt-6 rise">DevHusTech · {fmt(a.date)}</p>
          <div className="insight-body mt-10" onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: a.body }} />
        </div>
      </article>
      <section className="px-5 md:px-10 pb-16">
        <div className="max-w-3xl mx-auto card relative overflow-hidden p-8 md:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_100%,rgba(109,92,255,.3),transparent)]" />
          <p className="relative display d-md">Planning a website?</p>
          <p className="relative mt-3 text-silver/85">Tell us what you need and we’ll reply with a clear scope and price.</p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            <Link to="/quote" className="btn btn-grad btn-primary">Get a free quote →</Link>
            <Link to="/services" className="btn btn-ghost">Services & pricing</Link>
          </div>
        </div>
        {more.length > 0 && (
          <div className="max-w-3xl mx-auto mt-10">
            <p className="mono text-mute mb-4">More insights</p>
            <div className="grid gap-3">
              {more.map((m) => <Link key={m.slug} to={`/insights/${m.slug}`} className="card p-5 hover:text-ink text-silver block">{m.title} →</Link>)}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
