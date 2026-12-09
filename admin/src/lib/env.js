const env = import.meta.env || {};
export const API_URL = String(env.VITE_API_URL || '').replace(/\/$/, '');
export const SITE_URL = String(env.VITE_SITE_URL || '').replace(/\/$/, '');
export const MOCK = env.VITE_MOCK === '1'; // demo mode: data lives in this browser only
export const ASSET = (p) => `${env.BASE_URL || '/'}${p.replace(/^\//, '')}`;
