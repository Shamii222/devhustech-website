import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from './api.js';

// Auth + hash routing + toasts in one small context.
const Ctx = createContext(null);
const readHash = () => { const h = window.location.hash.replace(/^#/, '') || '/'; const [path, qs = ''] = h.split('?'); return { path, query: new URLSearchParams(qs) }; };

export function AppProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(!!getToken());
  const [loc, setLoc] = useState(readHash);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const on = () => setLoc(readHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const logout = useCallback(() => { setToken(null); setAdmin(null); window.location.hash = '/login'; }, []);
  useEffect(() => {
    window.addEventListener('dht-logout', logout);
    if (getToken()) api('GET', '/auth/me').then((d) => setAdmin(d.admin)).catch(() => setToken(null)).finally(() => setChecking(false));
    return () => window.removeEventListener('dht-logout', logout);
  }, [logout]);

  const login = async (email, password) => {
    const d = await api('POST', '/auth/login', { email, password });
    setToken(d.token); setAdmin(d.admin);
  };
  const go = (to) => { window.location.hash = to; };
  const toast = useCallback((text, kind = 'ok') => {
    const id = Math.random();
    setToasts((t) => [...t, { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  return (
    <Ctx.Provider value={{ admin, checking, login, logout, ...loc, go, toast }}>
      {children}
      <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-[200] grid gap-2 justify-items-end pointer-events-none" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`fade-in card pointer-events-auto px-4 py-3 text-[14px] flex items-center gap-3 ${t.kind === 'bad' ? '!border-[#ff6b6b]/60' : ''}`}>
            <span className={`w-2 h-2 rounded-full ${t.kind === 'bad' ? 'bg-bad' : 'bg-ok'}`} />{t.text}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export const useApp = () => useContext(Ctx);
