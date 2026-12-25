import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Link, pathFor, type Route } from '../lib/router';

export default function Navbar({ route }: { route: Route }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const home = pathFor({ page: 'home' }, lang);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const links = [
    { to: home, label: t.nav.home, current: route.page === 'home' },
    { to: pathFor({ page: 'works' }, lang), label: t.nav.gallery, current: route.page !== 'home' },
    { to: `${home}#about`, label: t.nav.about },
    { to: `${home}#press`, label: t.nav.press },
    { to: `${home}#timeline`, label: t.nav.timeline },
    { to: `${home}#contact`, label: t.nav.inquiries },
  ];

  return (
    <header className="topbar">
      <div className="container flex items-center justify-between h-16">
        <Link to={home} className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="flex flex-col leading-tight">
            <span className="text-lg" style={{ fontFamily: 'var(--font-display)' }}>Gül Derman</span>
            <span className="text-[0.6rem] tracking-[0.15em] text-[var(--color-warm-gray)]" style={{ fontFamily: 'var(--font-ui)' }}>1942 – 1994</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="nav-link" aria-current={l.current ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            aria-label={lang === 'en' ? 'Türkçe' : 'English'}
            lang={lang === 'en' ? 'tr' : 'en'}
            className="filter-pill"
          >
            {lang === 'en' ? 'TR' : 'EN'}
          </button>
          <button className="md:hidden p-1" onClick={() => setMobileOpen(true)} aria-label={lang === 'tr' ? 'Menü' : 'Menu'}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 h-[100dvh] z-[100] bg-[var(--color-cream)] flex flex-col p-8">
          <button className="self-end mb-10" onClick={() => setMobileOpen(false)} aria-label={t.lightbox.close}>
            <X size={28} />
          </button>
          <nav className="flex flex-col gap-6">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="text-2xl" style={{ fontFamily: 'var(--font-display)' }}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
