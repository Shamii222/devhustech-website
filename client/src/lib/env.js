// Vite exposes VITE_* variables on import.meta.env.
const env = import.meta.env || {};
// Production builds without VITE_API_URL (e.g. Hostinger) use the live API.
export const API_URL = String(env.VITE_API_URL || (env.PROD ? 'https://devhustech-api.vercel.app' : '')).replace(/\/$/, '');
export const ROUTER_MODE = env.VITE_ROUTER === 'hash' ? 'hash' : 'history';
export const MOCK = env.VITE_MOCK === '1'; // preview/demo builds without a running API
export const ASSET = (p) => `${env.BASE_URL || '/'}${p.replace(/^\//, '')}`;
