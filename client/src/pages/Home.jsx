import { useEffect, useRef, useState } from 'react';
import { Link } from '../lib/router.jsx';
import Split from '../components/Split.jsx';
import Logo from '../components/Logo.jsx';
import BillingToggle from '../components/BillingToggle.jsx';
import { ServiceTile } from '../components/ServiceCard.jsx';
import ServiceSkeleton from '../components/ServiceSkeleton.jsx';
import { useServices } from '../lib/services.jsx';
import { PROCESS, TECH, WHY } from '../data/content.js';
import ProjectCard, { ProjectSkeleton } from '../components/ProjectCard.jsx';
import { fetchProjects } from '../lib/api.js';
import { PROJECT_TYPES } from '../lib/projects.js';
import projectsSeed from '../data/projectsSeed.js';
import useReveal from '../lib/useReveal.js';

// 05 / Selected projects: managed in the admin dashboard (add, remove, category, link, preview image).
const STARTER = projectsSeed.map((p, i) => ({ ...p, id: `seed-${i}`, url: '' }));
function Showcase() {
  const [projects, setProjects] = useState(null);
  const [type, setType] = useState('all');
  useEffect(() => {
    let live = true;
    const load = () => fetchProjects().then((list) => { if (live) setProjects((list ?? STARTER).filter((p) => p.showOnHome !== false)); });
    load();
    const onVis = () => document.visibilityState === 'visible' && load();
    window.addEventListener('focus', load);
    document.addEventListener('visibilitychange', onVis);
    return () => { live = false; window.removeEventListener('focus', load); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  const types = PROJECT_TYPES.filter(([k]) => projects?.some((p) => p.type === k));
  const shown = (projects || []).filter((p) => type === 'all' || p.type === type);
  useReveal(projects, type);
  if (projects && projects.length === 0) return null; // nothing published yet: hide the section

  return (
    <section id="h-work" className="px-5 md:px-10 py-20 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-4">
        <div><p className="mono text-silver eyebrow mb-6 rise">05 / Showcase</p><Split className="display d-lg">Selected projects</Split></div>
        <Link to="/quote" className="btn btn-ghost rise">Start yours →</Link>
      </div>
      <p className="mono text-mute mb-8">Our range, from single-page sites to business-level builds. Tap a project to open it.</p>
      {types.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter projects by type">
          {[['all', 'All'], ...types].map(([k, l]) => (
            <button key={k} type="button" onClick={() => setType(k)} aria-pressed={type === k}
              className={`h-9 px-4 rounded-full border text-[13.5px] transition ${type === k ? 'text-white border-transparent bg-gradient-to-r from-indigo to-blue shadow-[0_6px_18px_rgba(109,92,255,.3)]' : 'border-line text-silver hover:border-indigo/50'}`}>{l}</button>
          ))}
        </div>
      )}
      <div className="grid md:grid-cols-2 gap-5" style={{ perspective: 1600 }}>
        {!projects ? <ProjectSkeleton count={4} /> : shown.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
      </div>
    </section>
  );
}

function Marquee() {
  const row = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let x = 0, raf;
    const tick = () => {
      const el = row.current;
      if (el) {
        if (!reduce) x -= 0.5;
        const w = el.scrollWidth / 2;
        const off = (((x - window.scrollY * 0.5) % w) + w) % w;
        el.style.transform = `translateX(${-off}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  const items = TECH.slice(0, 12);
  const run = (copy) => items.flatMap((t, i) => [
    <span key={`${copy}-${t}`} className={`marquee-word${i % 3 === 1 ? ' grad-text' : ''}`}>{t}</span>,
    <span key={`${copy}-${t}-dot`} className="w-3 h-3 rounded-sm bg-gradient-to-br from-indigo to-blue shrink-0" />,
  ]);
  return (
    <div ref={row} className="flex items-center gap-10 whitespace-nowrap display d-xl will-change-transform" aria-label={items.join(', ')}>
      {run('a')}{run('b')}
    </div>
  );
}

export default function Home() {
  const { services, loading } = useServices();
  const featured = services.filter((s) => s.showOnHome !== false).slice(0, 6);

  return (
    <>
      {/* HERO: text left, 3D logo slot right (stacked on phones: logo slot above text) */}
      <section id="h-hero" className="relative overflow-hidden min-h-[100svh] grid md:grid-cols-12 md:items-center gap-x-8 px-5 md:px-10 pt-24 md:pt-28 pb-16">
        <div className="pointer-events-none absolute -right-[15vw] top-[10vh] w-[70vw] h-[80vh] rounded-full bg-[radial-gradient(closest-side,rgba(109,92,255,.35),rgba(59,130,246,.12)_55%,transparent)] blur-2xl" />
        <div id="slot-hero" className="logo-slot order-first md:order-last md:col-span-5 h-[30svh] min-h-[180px] md:h-[min(62vh,560px)]" aria-hidden="true" />
        <div className="relative md:col-span-7">
          <p className="mono text-silver eyebrow mb-6 md:mb-7 rise">Web development studio</p>
          <Split as="h1" className="display d-xxl max-w-[11ch]">Websites that work as hard as you do.</Split>
          <p className="mt-6 md:mt-7 text-[16px] md:text-[17px] text-silver/90 max-w-xl rise">We design, build, host and maintain websites, from a sharp single-page site to a full business platform. On any stack you need.</p>
          <div className="mt-8 md:mt-9 flex flex-wrap gap-3 rise">
            <Link to="/quote" className="btn btn-grad btn-primary">Get a Quote <span aria-hidden="true">→</span></Link>
            <Link to="/services" className="btn btn-ghost">Explore services</Link>
          </div>
          <div className="mt-12 md:mt-14 flex flex-wrap gap-x-10 gap-y-4 rise">
            <div><p className="font-display text-xl md:text-2xl">Single-page → Business</p><p className="mono text-mute mt-1">Every size of website</p></div>
            <div><p className="font-display text-xl md:text-2xl">Hosting & SSL included</p><p className="mono text-mute mt-1">In every plan</p></div>
          </div>
        </div>
        <a href="#h-statement" onClick={(e) => { e.preventDefault(); document.getElementById('h-statement')?.scrollIntoView({ behavior: 'smooth' }); }} className="hidden md:flex absolute left-10 bottom-6 mono text-mute hover:text-ink items-center gap-3"><span className="animate-bounce">↓</span> Scroll to discover</a>
      </section>

      {/* STATEMENT: text left, logo slot right */}
      <section id="h-statement" className="min-h-[100svh] grid md:grid-cols-12 md:items-center gap-x-8 px-5 md:px-10 py-20 md:py-24">
        <div className="md:col-span-7">
          <p className="mono text-silver eyebrow mb-8 rise">01 / Who we are</p>
          <Split className="display d-lg">From a single landing page to a full business platform. Designed, built and looked after by one team.</Split>
          <div className="mt-10 max-w-[440px] rise">
            <p className="text-silver/90 leading-relaxed">New website or a revamp of the one you already have, with hosting and SSL included in every plan. Pay once, or choose a monthly plan that also includes your domain and content updates.</p>
            <Link to="/about" className="btn btn-ghost mt-7">About DevHusTech</Link>
          </div>
        </div>
        <div id="slot-statement" className="logo-slot order-first md:order-last md:col-span-5 h-[30svh] min-h-[180px] mb-6 md:mb-0 md:h-[min(60vh,520px)]" aria-hidden="true" />
      </section>

      <section id="h-stack" className="py-24 md:py-28 overflow-hidden">
        <p className="mono text-silver eyebrow mb-10 px-5 md:px-10 rise">02 / Any stack, on demand</p>
        <Marquee />
        <p className="mt-10 px-5 md:px-10 text-silver/80 max-w-xl rise">Need a specific framework or technology? Tell us and we build on what your project needs, not just what we prefer.</p>
      </section>

      <section id="h-services" className="px-5 md:px-10 py-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-12">
          <div><p className="mono text-silver eyebrow mb-6 rise">03 / What we build</p><Split className="display d-lg">Services</Split></div>
          <div className="flex flex-wrap items-center gap-3 rise">
            <BillingToggle />
            <Link to="/services" className="btn btn-ghost">All services →</Link>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" style={{ perspective: 1400 }}>
          {loading ? <ServiceSkeleton count={6} /> : featured.map((s) => <ServiceTile key={s.id} s={s} />)}
        </div>
      </section>

      <section id="h-process" className="px-5 md:px-10 py-20 md:py-24">
        <p className="mono text-silver eyebrow mb-6 rise">04 / How we work</p>
        <Split className="display d-lg max-w-[16ch]">A clear process, start to finish.</Split>
        <ol className="mt-12 grid sm:grid-cols-2 md:grid-cols-5 gap-4">
          {PROCESS.map(([n, d], i) => (
            <li key={n} className="card p-6 rise"><p className="mono text-indigo">0{i + 1}</p><p className="font-display text-xl mt-6">{n}</p><p className="text-silver/80 text-[14px] mt-2">{d}</p></li>
          ))}
        </ol>
      </section>

      <Showcase />

      <section id="h-why" className="px-5 md:px-10 py-20 md:py-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="mono text-silver eyebrow mb-6 rise">06 / Why DevHusTech</p>
            <Split className="display d-lg">Launch is the start, not the end.</Split>
            <p className="mt-6 text-silver/85 max-w-md rise">Every plan includes hosting and an SSL certificate, and monthly plans add content updates each month, so your site keeps working long after go-live.</p>
          </div>
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {WHY.map(([n, d], i) => (
              <div key={n} className={`card p-6 rise ${i === 0 ? 'sm:col-span-2 bg-gradient-to-br from-indigo/20 to-blue/5' : ''}`}><p className="font-display text-xl">{n}</p><p className="text-silver/80 text-[15px] mt-2">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 md:px-10 py-20 md:py-24">
        <div className="card relative overflow-hidden p-8 md:p-16 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_120%,rgba(109,92,255,.35),transparent)]" />
          <Logo className="relative mx-auto w-36 md:w-40 mb-8 block" />
          <Split className="relative display d-lg max-w-[16ch] mx-auto">Have a website in mind? Let’s build it.</Split>
          <p className="relative mt-5 text-silver/85 rise">Tell us about your project and we’ll reply with a clear scope and quote.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3 rise"><Link to="/quote" className="btn btn-grad btn-primary">Get a Quote →</Link><Link to="/contact" className="btn btn-ghost">Contact us</Link></div>
        </div>
      </section>
    </>
  );
}
