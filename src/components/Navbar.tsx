import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#about', label: t.nav.about },
    { href: '#press', label: t.nav.press },
    { href: '#timeline', label: t.nav.timeline },
    { href: '#contact', label: t.nav.inquiries },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[rgba(253,248,240,0.95)] backdrop-blur-md border-b border-[var(--color-light-gray)] shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#home" className="flex flex-col">
          <span className="font-[var(--font-display)] text-xl md:text-2xl font-bold text-[var(--color-charcoal)] tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Gül Derman
          </span>
          <span className="font-[var(--font-ui)] text-[0.6rem] uppercase tracking-[0.15em] text-[var(--color-warm-gray)]" style={{ fontFamily: 'var(--font-ui)' }}>
            1942 – 1994
          </span>
        </a>

        {/* Center nav links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.75rem] uppercase tracking-[0.08em] font-medium text-[var(--color-warm-gray)] hover:text-[var(--color-deep-blue)] transition-colors"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: language toggle + mobile menu */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
            aria-label={lang === 'en' ? 'Türkçe' : 'English'}
            lang={lang === 'en' ? 'tr' : 'en'}
            className="text-[0.7rem] uppercase tracking-[0.1em] font-semibold px-3 py-1.5 rounded-full border border-[var(--color-light-gray)] text-[var(--color-warm-gray)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] transition-all"
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {lang === 'en' ? 'TR' : 'EN'}
          </button>

          <button
            className="md:hidden text-[var(--color-charcoal)]"
            onClick={() => setMobileOpen(true)}
            aria-label={lang === 'tr' ? 'Menü' : 'Menu'}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[var(--color-cream)] flex flex-col p-8">
          <button
            className="self-end mb-12 text-[var(--color-charcoal)]"
            onClick={() => setMobileOpen(false)}
            aria-label={t.lightbox.close}
          >
            <X size={28} />
          </button>
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-semibold text-[var(--color-charcoal)] hover:text-[var(--color-gold)] transition-colors"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
