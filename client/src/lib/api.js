import { API_URL, MOCK } from './env.js';
import defaultServices from '../data/defaultServices.js';
import { loadDemo, newReference, saveDemo } from './demoStore.js';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.details = data.details;
    err.status = res.status;
    throw err;
  }
  return data;
}

// Services shown on the website (managed in the admin dashboard).
export async function fetchServices() {
  if (MOCK) return loadDemo().services.filter((x) => x.active !== false).sort((a, b) => a.order - b.order);
  try {
    const { services } = await request('/services');
    return services?.length ? services : defaultServices;
  } catch {
    return defaultServices; // keep the site useful if the API is briefly unreachable
  }
}

// Showcase projects on the home page (managed in the admin dashboard).
export async function fetchProjects() {
  if (MOCK) return loadDemo().projects.filter((x) => x.active !== false).sort((a, b) => a.order - b.order);
  try {
    const { projects } = await request('/projects');
    return projects || [];
  } catch {
    return null; // unreachable: the section shows the starter concepts instead of an empty grid
  }
}

// "Get a Quote" form → saved in MongoDB, visible in the admin dashboard.
export async function submitQuote(payload) {
  if (MOCK) {
    await new Promise((r) => setTimeout(r, 700));
    const reference = newReference();
    const db = loadDemo();
    const now = new Date().toISOString();
    const { website, serviceId, ...rest } = payload;
    db.quotes.unshift({ ...rest, id: 'q' + Math.random().toString(36).slice(2, 9), reference, status: 'new', notes: '', createdAt: now, updatedAt: now });
    saveDemo(db);
    return { ok: true, reference };
  }
  return request('/quotes', { method: 'POST', body: JSON.stringify(payload) });
}
