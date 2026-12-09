// Demo-mode API: same shape as the real server, data kept in this browser's localStorage.
import { loadDemo, newReference, resetDemoStore, saveDemo } from './demoStore.js';

export const DEMO_LOGIN = { email: 'demo@devhustech.com', password: 'demo1234' };

let db = loadDemo();
const save = () => saveDemo(db);
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const slugify = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const fail = (status, error) => { const e = new Error(error); e.status = status; throw e; };
const sorted = () => [...db.services].sort((a, b) => a.order - b.order);

export async function mockRequest(method, path, body) {
  await wait();
  db = loadDemo(); // pick up changes made on the website preview (new quote requests)
  const [p, qs = ''] = path.split('?');
  const q = new URLSearchParams(qs);
  const parts = p.split('/').filter(Boolean); // e.g. ['services','s1']

  if (p === '/auth/login') {
    if (body.email?.toLowerCase() === DEMO_LOGIN.email && body.password === DEMO_LOGIN.password) return { token: 'demo-token', admin: { id: 'a1', email: DEMO_LOGIN.email, name: 'Demo Admin' } };
    fail(401, 'Wrong email or password');
  }
  if (p === '/auth/me') return { admin: { id: 'a1', email: DEMO_LOGIN.email, name: 'Demo Admin' } };
  if (p === '/auth/password') return { ok: true };

  if (parts[0] === 'services') {
    if (method === 'GET') return { services: sorted() };
    if (method === 'POST') {
      if (!body.title) fail(400, 'Title is required');
      const s = { ...body, id: 's' + Math.random().toString(36).slice(2, 8), slug: slugify(body.slug || body.title), order: db.services.length, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      db.services.push(s); save(); return { service: s };
    }
    if (method === 'PUT' && parts[1] === 'reorder') {
      body.ids.forEach((id, i) => { const s = db.services.find((x) => x.id === id); if (s) s.order = i; });
      save(); return { services: sorted() };
    }
    const s = db.services.find((x) => x.id === parts[1]);
    if (!s) fail(404, 'Service not found');
    if (method === 'PUT') { Object.assign(s, body, { slug: slugify(body.slug || body.title || s.title), updatedAt: new Date().toISOString() }); save(); return { service: s }; }
    if (method === 'DELETE') { db.services = db.services.filter((x) => x !== s); save(); return { ok: true }; }
  }

  if (parts[0] === 'quotes') {
    if (method === 'GET') {
      let list = [...db.quotes].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const counts = list.reduce((m, x) => ({ ...m, [x.status]: (m[x.status] || 0) + 1 }), {});
      if (q.get('status')) list = list.filter((x) => x.status === q.get('status'));
      const term = (q.get('q') || '').toLowerCase();
      if (term) list = list.filter((x) => [x.name, x.email, x.company, x.reference, x.service].join(' ').toLowerCase().includes(term));
      return { quotes: list, total: list.length, page: 1, pages: 1, counts };
    }
    const item = db.quotes.find((x) => x.id === parts[1]);
    if (!item) fail(404, 'Quote not found');
    if (method === 'PATCH') { Object.assign(item, body, { updatedAt: new Date().toISOString() }); save(); return { quote: item }; }
    if (method === 'DELETE') { db.quotes = db.quotes.filter((x) => x !== item); save(); return { ok: true }; }
  }
  fail(404, 'Not found');
}

export function resetDemo() { db = resetDemoStore(); }
export { newReference };
