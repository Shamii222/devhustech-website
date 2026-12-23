const env = import.meta.env || {};
// Production builds without these variables (e.g. Hostinger) use the live API and website.
export const API_URL = String(env.VITE_API_URL || (env.PROD ? 'https://devhustech-api.vercel.app' : '')).replace(/\/$/, '');
export const SITE_URL = String(env.VITE_SITE_URL || (env.PROD ? 'https://devhustech.com' : '')).replace(/\/$/, '');
export const MOCK = env.VITE_MOCK === '1'; // demo mode: data lives in this browser only
export const ASSET = (p) => `${env.BASE_URL || '/'}${p.replace(/^\//, '')}`;
