import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ROUTER_MODE } from './env.js';

// A tiny router: clean URLs (history mode) in production, /#/path in hash mode.
const RouterCtx = createContext(null);

const read = () => {
  if (ROUTER_MODE === 'hash') {
    const h = window.location.hash.replace(/^#/, '') || '/';
    const [path, search = ''] = h.split('?');
    return { path: path.startsWith('/') ? path : '/' + path, search: search ? '?' + search : '' };
  }
  return { path: window.location.pathname || '/', search: window.location.search };
};

export const href = (to) => (ROUTER_MODE === 'hash' ? '#' + to : to);

export function RouterProvider({ children }) {
  const [loc, setLoc] = useState(read);
  useEffect(() => {
    const on = () => setLoc(read());
    window.addEventListener(ROUTER_MODE === 'hash' ? 'hashchange' : 'popstate', on);
    return () => window.removeEventListener(ROUTER_MODE === 'hash' ? 'hashchange' : 'popstate', on);
  }, []);
  const navigate = useCallback((to, { replace = false } = {}) => {
    if (ROUTER_MODE === 'hash') {
      if (replace) window.location.replace('#' + to);
      else window.location.hash = to;
    } else {
      window.history[replace ? 'replaceState' : 'pushState']({}, '', to);
      setLoc(read());
    }
  }, []);
  const value = useMemo(() => ({ ...loc, query: new URLSearchParams(loc.search), navigate }), [loc, navigate]);
  return <RouterCtx.Provider value={value}>{children}</RouterCtx.Provider>;
}

export const useRouter = () => useContext(RouterCtx);

export function Link({ to, children, onClick, ...rest }) {
  const { navigate } = useRouter();
  return (
    <a
      href={href(to)}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
