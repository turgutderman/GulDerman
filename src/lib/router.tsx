import { useEffect, useLayoutEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react';

// Three kinds of page. English is at the root; Turkish is /tr and /eserler.
export type Route =
  | { page: 'home' }
  | { page: 'works' }
  | { page: 'private' }
  | { page: 'public' }
  | { page: 'work'; id: string };

export function parsePath(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean);
  if (parts[0] === 'en' || parts[0] === 'tr') parts.shift();
  if (parts[0] === 'private-collections' || parts[0] === 'ozel-koleksiyonlar') return { page: 'private' };
  if (parts[0] === 'public-collections' || parts[0] === 'kamu-koleksiyonlari') return { page: 'public' };
  if (parts[0] === 'eserler' || parts[0] === 'works') {
    return parts[1] ? { page: 'work', id: decodeURIComponent(parts[1]) } : { page: 'works' };
  }
  return { page: 'home' };
}

export function pathFor(route: Route, lang: 'tr' | 'en'): string {
  if (route.page === 'home') return lang === 'en' ? '/' : '/tr';
  if (route.page === 'private') return lang === 'en' ? '/private-collections' : '/ozel-koleksiyonlar';
  if (route.page === 'public') return lang === 'en' ? '/public-collections' : '/kamu-koleksiyonlari';
  const works = lang === 'en' ? '/works' : '/eserler';
  return route.page === 'works' ? works : `${works}/${encodeURIComponent(route.id)}`;
}

const EVENT = 'gd:navigate';

export function navigate(to: string, { replace = false, keepScroll = false } = {}) {
  // Remember where we were, so Back returns to the same place in the gallery.
  window.history.replaceState({ ...window.history.state, y: window.scrollY }, '');
  window.history[replace ? 'replaceState' : 'pushState']({ keepScroll }, '', to);
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useLocation() {
  const read = () => ({
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  });
  const [state, setState] = useState(() => ({ ...read(), y: null as number | null, keep: false, n: 0 }));

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const onPop = () => setState(s => ({ ...read(), y: window.history.state?.y ?? 0, keep: false, n: s.n + 1 }));
    const onNav = () => setState(s => ({ ...read(), y: null, keep: !!window.history.state?.keepScroll, n: s.n + 1 }));
    window.addEventListener('popstate', onPop);
    window.addEventListener(EVENT, onNav);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener(EVENT, onNav);
    };
  }, []);

  useLayoutEffect(() => {
    if (state.keep) return;
    const go = () => {
      const target = state.hash ? document.getElementById(state.hash.slice(1)) : null;
      if (state.y !== null) window.scrollTo({ top: state.y, behavior: 'instant' });
      else if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: 'instant' });
    };
    go();
    // A direct visit to /#about: repeat once fonts and layout have settled.
    if (state.n === 0 && state.hash) {
      const timer = window.setTimeout(go, 350);
      return () => window.clearTimeout(timer);
    }
  }, [state]);

  return state;
}

export function Link({ to, onClick, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
