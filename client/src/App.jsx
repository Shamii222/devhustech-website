import { useEffect } from 'react';
import { useRouter } from './lib/router.jsx';
import useReveal from './lib/useReveal.js';
import { useServices } from './lib/services.jsx';
import Nav from './components/Nav.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import Logo3D from './components/Logo3D.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Contact from './pages/Contact.jsx';
import Quote from './pages/Quote.jsx';
import NotFound from './pages/NotFound.jsx';
import { InsightsList, InsightArticle } from './pages/Insights.jsx';
import { findInsight } from './data/insights.js';
import { MOCK } from './lib/env.js';
import LaunchGate from './components/LaunchGate.jsx';
import PromoPopup from './components/PromoPopup.jsx';
import Decor from './components/Decor.jsx';
import { useSettings } from './lib/settings.jsx';

const ROUTES = {
  '/': { el: Home, title: 'DevHusTech | Web Development' },
  '/about': { el: About, title: 'About DevHusTech | Web Design & Development' },
  '/services': { el: Services, title: 'Website Packages & Pricing | DevHusTech' },
  '/contact': { el: Contact, title: 'Contact DevHusTech | Web Development' },
  '/quote': { el: Quote, title: 'Get a Free Website Quote | DevHusTech' },
  '/insights': { el: InsightsList, title: 'Insights: Website Guides for South African Businesses | DevHusTech' },
};

// /insights/<slug> article pages
const articleRoute = (path) => {
  const m = path.match(/^\/insights\/([a-z0-9-]+)$/);
  const a = m && findInsight(m[1]);
  return a ? { el: InsightArticle, props: { slug: a.slug }, title: `${a.seoTitle} | DevHusTech` } : null;
};

export default function App() {
  const { path } = useRouter();
  const { services } = useServices();
  const { settings, locked } = useSettings();
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const route = ROUTES[clean] || articleRoute(clean);
  const Page = route?.el || NotFound;

  useEffect(() => {
    document.title = route?.title || 'Page not found | DevHusTech';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [clean]); // eslint-disable-line react-hooks/exhaustive-deps

  useReveal(clean, services);

  // gentle 3D tilt on cards marked data-tilt (mouse only)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const on = (e) => {
      if (e.pointerType !== 'mouse') return;
      const el = e.target.closest && e.target.closest('[data-tilt]');
      document.querySelectorAll('[data-tilt].tilting').forEach((t) => { if (t !== el) { t.classList.remove('tilting'); t.style.transform = ''; } });
      if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.classList.add('tilting');
      el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
    };
    document.addEventListener('pointermove', on);
    return () => document.removeEventListener('pointermove', on);
  }, []);

  return (
    <>
      <Loader />
      <div id="site-root">
        <Logo3D active={clean === '/'} />
        <Nav />
        <main className="over" key={clean}>
          <div className="route-fade"><Page {...(route?.props || {})} /></div>
        </main>
        <Footer />
      </div>
      <LaunchGate />
      <PromoPopup />
      <Decor />
      {settings.preview && !locked && settings.launch.enabled && new Date(settings.launch.at).getTime() > Date.now() && (
        <div className="fixed right-3 bottom-3 z-[96] glass rounded-full px-4 h-10 inline-flex items-center gap-2 text-[13px] text-silver">
          <span className="live-dot" />Preview: visitors still see the countdown
        </div>
      )}
      {MOCK && (
        <a href="./admin/index.html" className="fixed left-3 bottom-3 z-[60] glass rounded-full px-4 h-10 inline-flex items-center gap-2 text-[13px] text-silver hover:text-ink" title="Demo preview only, not part of the live website">
          <span className="w-2 h-2 rounded-full bg-gradient-to-br from-indigo to-blue" />Admin demo
        </a>
      )}
    </>
  );
}
