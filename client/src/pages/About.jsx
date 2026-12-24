import { Link } from '../lib/router.jsx';
import Split from '../components/Split.jsx';
import { ABOUT_LIST, VALUES } from '../data/content.js';

export default function About() {
  return (
    <>
      <section className="px-5 md:px-10 pt-36 md:pt-40 pb-16 md:pb-20">
        <p className="mono text-silver eyebrow mb-7 rise">About DevHusTech</p>
        <Split as="h1" className="display d-xl max-w-[16ch]">We build websites and stay to look after them.</Split>
        <div className="mt-12 grid md:grid-cols-2 gap-8 md:gap-10 max-w-6xl">
          <p className="text-[16px] md:text-[17px] text-silver/90 leading-relaxed rise">DevHusTech is a web development company. We plan, design and develop complete websites for businesses of every size: a focused single-page site, a moderate multi-page website, or a business-level platform with backend and hosting set up for you.</p>
          <p className="text-[16px] md:text-[17px] text-silver/90 leading-relaxed rise">Already have a website? We revamp it with a new design, faster code and a better structure. If your project needs a specific technology or framework, we work on that too. Hosting and SSL are included in every plan, and monthly plans add regular content updates, so your site stays secure and up to date after launch.</p>
        </div>
      </section>
      <section className="px-5 md:px-10 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-4">
          {VALUES.map(([n, d], i) => (
            <div key={n} className="card p-8 rise"><p className="mono text-indigo">0{i + 1}</p><p className="display d-md mt-8">{n}</p><p className="text-silver/80 mt-3">{d}</p></div>
          ))}
        </div>
      </section>
      <section className="px-5 md:px-10 py-16 md:py-20">
        <p className="mono text-silver eyebrow mb-6 rise">What we do</p>
        <Split className="display d-lg max-w-[18ch]">One team for the whole life of your website.</Split>
        <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ABOUT_LIST.map((t) => <li key={t} className="card p-5 flex gap-3 rise"><span className="text-indigo">✓</span><span className="text-silver">{t}</span></li>)}
        </ul>
      </section>
      <section className="px-5 md:px-10 py-16 md:py-20">
        <div className="card relative overflow-hidden p-8 md:p-14 grid md:grid-cols-12 gap-8 items-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_90%_at_100%_100%,rgba(109,92,255,.3),transparent)]" />
          <div className="relative md:col-span-8">
            <Split className="display d-lg max-w-[18ch]">Ready when you are.</Split>
            <p className="mt-4 text-silver/85 max-w-xl rise">See our services and prices, per month or one time, or tell us what you need and we’ll send a quote.</p>
          </div>
          <div className="relative md:col-span-4 flex flex-wrap md:justify-end gap-3 rise">
            <Link to="/services" className="btn btn-ghost">Services & pricing</Link>
            <Link to="/quote" className="btn btn-grad btn-primary">Get a Quote →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
