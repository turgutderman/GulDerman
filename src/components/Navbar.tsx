import { useState, useEffect, type CSSProperties } from 'react';
import { TAB_COLORS } from '../lib/colors';
import { Menu, Search, X } from 'lucide-react';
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
    { to: pathFor({ page: 'works' }, lang), label: t.nav.gallery, current: route.page === 'works' || route.page === 'private' || route.page === 'public' || route.page === 'work' },
    { to: `${home}#about`, label: t.nav.about },
    { to: `${home}#press`, label: t.nav.press },
    { to: `${home}#timeline`, label: t.nav.timeline },
    { to: `${home}#contact`, label: t.nav.inquiries },
  ];

  return (
    <header className="topbar">
      <div className="container flex items-center justify-between h-16">
        <Link to={home} className="flex items-center shrink-0" onClick={() => setMobileOpen(false)}>
          <img src="/GulDerman_Logo_E_Horizontal_Teal_2026_12_26.svg" alt="Gül Derman (1942–1994)" width={445} height={140} className="h-11 md:h-[52px] w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((l, i) => (
            <Link key={l.to} to={l.to} style={{ '--tab': TAB_COLORS[i % TAB_COLORS.length] } as CSSProperties} className="nav-link" aria-current={l.current ? 'page' : undefined}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to={`${pathFor({ page: 'works' }, lang)}?q=`} className="p-1" aria-label={lang === 'tr' ? 'Ara' : 'Search'} onClick={() => setMobileOpen(false)}>
            <Search size={20} />
          </Link>
          <button
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            aria-label={lang === 'en' ? 'Türkçe' : 'English'}
            lang={lang === 'en' ? 'tr' : 'en'}
            className="filter-pill"
          >
            {lang === 'en' ? 'TR' : 'EN'}
          </button>
          <button className="lg:hidden p-1" onClick={() => setMobileOpen(true)} aria-label={lang === 'tr' ? 'Menü' : 'Menu'}>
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
            {links.map((l, i) => (
              <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="text-2xl" style={{ fontFamily: 'var(--font-display)', color: TAB_COLORS[i % TAB_COLORS.length] }}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
