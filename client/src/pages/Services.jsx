import Split from '../components/Split.jsx';
import { Link } from '../lib/router.jsx';
import BillingToggle from '../components/BillingToggle.jsx';
import { ServiceCard } from '../components/ServiceCard.jsx';
import ServiceSkeleton from '../components/ServiceSkeleton.jsx';
import { useServices } from '../lib/services.jsx';
import useReveal from '../lib/useReveal.js';
import { FAQ, TECH } from '../data/content.js';

export default function Services() {
  const { services, billing, loading } = useServices();
  const packages = services.filter((s) => s.category === 'package');
  const more = services.filter((s) => s.category !== 'package');
  useReveal(services, billing);

  return (
    <>
      <section className="px-5 md:px-10 pt-36 md:pt-40 pb-12 md:pb-14">
        <p className="mono text-silver eyebrow mb-7 rise">Services</p>
        <Split as="h1" className="display d-xl max-w-[15ch]">Everything your website needs, in one place.</Split>
        <p className="mt-7 text-[16px] md:text-[17px] text-silver/90 max-w-2xl rise">Pick the package that fits your goals. Hosting and SSL are included in every plan. Pay per month or one time, your choice.</p>
      </section>

      {/* sticky billing switch so prices can be compared while scrolling */}
      <div className="sticky top-[88px] md:top-[100px] z-30 px-5 md:px-10 pb-6 pointer-events-none">
        <div className="pointer-events-auto inline-flex flex-wrap items-center gap-3 glass rounded-full p-1.5 pr-4">
          <BillingToggle className="!border-0 !bg-transparent !p-0" />
          <span className="mono text-mute hidden sm:inline">{billing === 'monthly' ? 'Domain, hosting & SSL included' : 'Hosting & SSL included · domain not included'}</span>
        </div>
      </div>

      {loading && (
        <section className="px-5 md:px-10 pb-10" aria-busy="true" aria-label="Loading services and prices">
          <p className="mono text-mute mb-5">Loading services & prices…</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"><ServiceSkeleton count={3} tall /></div>
        </section>
      )}

      {packages.length > 0 && (
        <section className="px-5 md:px-10 pb-10">
          <p className="mono text-mute mb-5">Website packages</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{packages.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
        </section>
      )}

      {more.length > 0 && (
        <section className="px-5 md:px-10 py-12 md:py-16">
          <p className="mono text-mute mb-5">More services</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{more.map((s) => <ServiceCard key={s.id} s={s} />)}</div>
        </section>
      )}

      <section className="px-5 md:px-10 py-12 md:py-16">
        <p className="mono text-silver eyebrow mb-6 rise">Technologies</p>
        <Split className="display d-lg max-w-[18ch]">Your stack or ours, on demand.</Split>
        <div className="mt-10 flex flex-wrap gap-2">
          {TECH.map((t) => <span key={t} className="tag !text-[12px] !px-4 !py-2">{t}</span>)}
          <span className="tag !text-[12px] !px-4 !py-2 !border-indigo/60 !text-ink">+ any framework on demand</span>
        </div>
      </section>

      <section className="px-5 md:px-10 py-12 md:py-16">
        <p className="mono text-silver eyebrow mb-6 rise">FAQ</p>
        <Split className="display d-lg">Good to know</Split>
        <div className="mt-10 max-w-4xl border-t border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="border-b border-line py-6">
              <summary className="flex justify-between gap-6 font-display text-lg md:text-xl">{q}<span className="plus text-indigo transition-transform text-2xl leading-none">+</span></summary>
              <p className="text-silver/85 mt-4 max-w-3xl">{a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-silver">
          <Link to="/insights/website-cost-south-africa" className="hover:text-ink">How much does a website cost in South Africa? →</Link>
          <Link to="/insights/payment-gateways-south-africa" className="hover:text-ink">PayFast, Yoco, Ozow or Paystack? →</Link>
        </div>
      </section>
    </>
  );
}
