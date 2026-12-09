import { createContext, useContext, useEffect, useState } from 'react';
import { fetchServices } from './api.js';
import defaultServices from '../data/defaultServices.js';
import { MOCK } from './env.js';

// Services come from the API (edited in the admin dashboard). Billing choice is shared across the site.
const Ctx = createContext(null);

export function ServicesProvider({ children }) {
  const [services, setServices] = useState(defaultServices);
  const [loading, setLoading] = useState(true);
  const [billing, setBillingState] = useState(() => {
    try { return sessionStorage.getItem('dht-billing') || 'monthly'; } catch { return 'monthly'; }
  });
  const setBilling = (b) => { setBillingState(b); try { sessionStorage.setItem('dht-billing', b); } catch { /* ignore */ } };
  useEffect(() => {
    let live = true;
    const load = () => fetchServices().then((s) => { if (live) { setServices([...s].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))); setLoading(false); } });
    load();
    // demo preview: pick up edits made in the admin demo straight away
    const onStorage = () => MOCK && load();
    const onFocus = () => MOCK && load();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => { live = false; window.removeEventListener('storage', onStorage); window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onFocus); };
  }, []);
  return <Ctx.Provider value={{ services, loading, billing, setBilling }}>{children}</Ctx.Provider>;
}

export const useServices = () => useContext(Ctx);
