// Demo-only data store shared by the website preview and the admin demo.
// Both apps are served from the same address in the preview, so they read and write the same browser storage:
// edit a service or project in the admin demo → the website preview shows it; send a quote on the website → it lands in the admin inbox.
// (The real apps use the Express + MongoDB API instead; this file is only used when VITE_MOCK=1.)
import defaultServices from '../data/defaultServices.js';
import projectsSeed from '../data/projectsSeed.js';

export const DEMO_KEY = 'dht-demo-db-v2';

const iso = (h) => new Date(Date.now() - h * 3600e3).toISOString();
const sampleQuotes = () => [
  { firstName: 'Sample', lastName: 'Client', email: 'client@example.com', country: 'South Africa', countryCode: 'ZA', dialCode: '+27', phone: '82 555 0101', company: 'Example Bakery', service: 'Moderate Website', billing: 'monthly', message: 'We need a website for our bakery with a menu, online orders for cakes and a gallery. About 6 pages.', status: 'new', createdAt: iso(3) },
  { firstName: 'Demo', lastName: 'Request', email: 'demo.request@example.com', country: 'South Africa', countryCode: 'ZA', dialCode: '+27', phone: '71 555 0199', company: 'Example Logistics', service: 'Website Revamp', billing: 'one-time', message: 'Our current website is slow and outdated. We want a modern redesign while keeping our Google rankings.', status: 'contacted', notes: 'Sent revamp proposal by email.', createdAt: iso(30) },
].map((q, i) => ({ id: `q${i + 1}`, reference: `DHT-DEMO-${1001 + i}`, name: `${q.firstName} ${q.lastName}`, notes: '', updatedAt: q.createdAt, ...q }));

const seedProjects = () => projectsSeed.map((p, i) => ({ description: '', url: '', hasImage: false, image: '', showOnHome: true, active: true, ...p, id: `p${i + 1}`, order: i, createdAt: iso(200), updatedAt: iso(200) }));
export const defaultDemoSettings = () => ({
  launch: { enabled: true, at: '2026-12-24T19:00:00.000Z', title: 'Something big is opening', message: 'A new web studio for websites of every level, with our biggest offer ever.', previewKey: 'demo-preview' },
  promo: { active: false, percent: 20, applyTo: 'all', serviceIds: [], popup: false, title: 'New Year launch offer', text: 'Our biggest discount ever on new websites. Limited time.', cta: 'See the offers', endsAt: null },
  decor: { christmas: false, snow: true, lights: true, banner: 'Merry Christmas & a happy New Year from DevHusTech' },
  updatedAt: new Date().toISOString(),
});
const seed = () => ({
  services: defaultServices.map((s, i) => ({ ...s, id: `s${i + 1}`, order: i, createdAt: iso(200), updatedAt: iso(200) })),
  quotes: sampleQuotes(),
  projects: seedProjects(),
  settings: defaultDemoSettings(),
});

export function loadDemo() {
  try {
    const d = JSON.parse(localStorage.getItem(DEMO_KEY));
    if (d && Array.isArray(d.services) && Array.isArray(d.quotes)) {
      if (!Array.isArray(d.projects)) { d.projects = seedProjects(); saveDemo(d); } // older demo data
      if (!d.settings) { d.settings = defaultDemoSettings(); saveDemo(d); }
      return d;
    }
  } catch { /* storage unavailable */ }
  const d = seed();
  saveDemo(d);
  return d;
}

export function saveDemo(d) {
  try { localStorage.setItem(DEMO_KEY, JSON.stringify(d)); } catch { /* storage unavailable */ }
}

export function resetDemoStore() {
  const d = seed();
  saveDemo(d);
  return d;
}

export const newReference = () => `DHT-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
