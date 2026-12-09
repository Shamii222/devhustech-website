import { API_URL, MOCK } from './env.js';
import { mockRequest } from './mock.js';

const TOKEN_KEY = 'dht-admin-token';
export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const setToken = (t) => { try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ } };

export async function api(method, path, body) {
  if (MOCK) return mockRequest(method, path, body);
  const token = getToken();
  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw Object.assign(new Error(`Can't reach the API at ${API_URL || 'this domain'}. Is the server running?`), { status: 0 });
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/auth/login') window.dispatchEvent(new Event('dht-logout'));
  if (!res.ok) throw Object.assign(new Error(data.error || `Request failed (${res.status})`), { status: res.status, details: data.details });
  return data;
}

export const Services = {
  list: () => api('GET', '/services/all').then((d) => d.services),
  create: (s) => api('POST', '/services', s).then((d) => d.service),
  update: (id, s) => api('PUT', `/services/${id}`, s).then((d) => d.service),
  remove: (id) => api('DELETE', `/services/${id}`),
  reorder: (ids) => api('PUT', '/services/reorder', { ids }).then((d) => d.services),
};

export const Projects = {
  list: () => api('GET', '/projects/all').then((d) => d.projects),
  create: (p) => api('POST', '/projects', p).then((d) => d.project),
  update: (id, p) => api('PUT', `/projects/${id}`, p).then((d) => d.project),
  remove: (id) => api('DELETE', `/projects/${id}`),
  reorder: (ids) => api('PUT', '/projects/reorder', { ids }).then((d) => d.projects),
};

export const Quotes = {
  list: (params = {}) => api('GET', `/quotes?${new URLSearchParams(Object.entries(params).filter(([, v]) => v))}`),
  update: (id, patch) => api('PATCH', `/quotes/${id}`, patch).then((d) => d.quote),
  remove: (id) => api('DELETE', `/quotes/${id}`),
};
