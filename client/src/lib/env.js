// Vite exposes VITE_* variables on import.meta.env.
const env = import.meta.env || {};
export const API_URL = String(env.VITE_API_URL || '').replace(/\/$/, '');
export const ROUTER_MODE = env.VITE_ROUTER === 'hash' ? 'hash' : 'history';
export const MOCK = env.VITE_MOCK === '1'; // preview/demo builds without a running API
export const ASSET = (p) => `${env.BASE_URL || '/'}${p.replace(/^\//, '')}`;
