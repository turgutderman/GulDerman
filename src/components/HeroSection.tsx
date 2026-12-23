import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS } from '../lib/artworks';
import { workTitle, workLine } from '../lib/format';

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const heroArtwork = ARTWORKS.find(a => a.id === 'gd-1129') || ARTWORKS[0];

  return (
    <section id="home" className="relative min-h-screen flex flex-col md:grid md:grid-cols-[58%_42%]">
      {/* Left: Hero Image */}
      <div className="relative overflow-hidden min-h-[50vh] md:min-h-screen">
        <img
          src={heroArtwork.image}
          alt={workTitle(heroArtwork, lang)}
          className="ken-burns absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay on right edge */}
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-r from-transparent to-[rgba(253,248,240,0.7)] hidden md:block" />
        {/* Bottom gradient for mobile */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--color-cream)] to-transparent md:hidden" />
      </div>

      {/* Right: Text content */}
      <div className="relative flex flex-col justify-center px-8 md:px-12 lg:px-16 py-12 md:py-0 bg-[var(--color-cream)]">
        {/* Decorative gold bar */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-[var(--color-gold)] hidden md:block" />

        <div className="max-w-md">
          <span className="tag-pill mb-4 inline-block">
            {workTitle(heroArtwork, lang)} · {workLine(heroArtwork, lang)}
          </span>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-charcoal)] mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Gül Derman
          </h1>

          <p
            className="text-lg md:text-xl text-[var(--color-deep-blue)] font-medium mb-2"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.hero.subtitle}
          </p>

          <p
            className="text-sm text-[var(--color-warm-gray)] mb-8 tracking-wide"
            style={{ fontFamily: 'var(--font-ui)' }}
          >
            {t.hero.tagline}
          </p>

          <a
            href="#gallery"
            className="btn-primary inline-flex items-center gap-2 no-underline"
          >
            {t.hero.cta}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
