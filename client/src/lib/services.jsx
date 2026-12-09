import { createContext, useContext, useEffect, useState } from 'react';
import { fetchServices } from './api.js';
import defaultServices from '../data/defaultServices.js';
import { MOCK } from './env.js';

// Services come from the API (edited in the admin dashboard). Billing choice is shared across the site.
const Ctx = createContext(null);

export function ServicesProvider({ children }) {
  // Live site: start empty and show a loading state, so visitors never see placeholder prices.
  const [services, setServices] = useState(() => (MOCK ? defaultServices : []));
  const [loading, setLoading] = useState(!MOCK);
  const [billing, setBillingState] = useState(() => {
    try { return sessionStorage.getItem('dht-billing') || 'monthly'; } catch { return 'monthly'; }
  });
  const setBilling = (b) => { setBillingState(b); try { sessionStorage.setItem('dht-billing', b); } catch { /* ignore */ } };
  useEffect(() => {
    let live = true;
    const load = () => fetchServices().then((s) => { if (live) { setServices([...s].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))); setLoading(false); } });
    load();
    // pick up price/service edits made in the admin dashboard when the visitor comes back to the tab
    const onStorage = () => MOCK && load();
    const onFocus = () => document.visibilityState !== 'hidden' && load();
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);
    return () => { live = false; window.removeEventListener('storage', onStorage); window.removeEventListener('focus', onFocus); document.removeEventListener('visibilitychange', onFocus); };
  }, []);
  return <Ctx.Provider value={{ services, loading, billing, setBilling }}>{children}</Ctx.Provider>;
}

export const useServices = () => useContext(Ctx);
