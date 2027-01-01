import { useLanguage } from '../i18n/LanguageContext';
import { Link, pathFor } from '../lib/router';

export default function AboutSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="py-20 md:py-28 bg-[var(--color-ivory)]">
      <div className="container">
        <div className="grid md:grid-cols-[40%_60%] gap-12 md:gap-16 items-center max-w-5xl mx-auto">
          {/* Left: Portrait */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-28 h-28 rounded-full bg-[var(--color-brass)] opacity-10" />
            <div className="absolute -bottom-3 -left-3 w-20 h-20 rounded-full bg-[var(--color-deep-blue)] opacity-10" />
            <figure>
              <div className="relative max-w-[300px] mx-auto aspect-[11/12] rounded-xl overflow-hidden shadow-lg">
                <img
                  src="/gul-derman-portrait.jpg"
                  alt={t.about.portraitCaption}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-center text-[var(--color-warm-gray)] italic" style={{ fontFamily: 'var(--font-body)' }}>
                {t.about.portraitCaption}
              </figcaption>
            </figure>
          </div>

          {/* Right: Bio text */}
          <div>
            <span className="tag-pill mb-4 inline-block">
              {t.about.title}
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-6"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Gül Derman
            </h2>
            <div className="space-y-4 text-[var(--color-charcoal)] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2}</p>
              <p>{t.about.bio3}</p>
              <p>{t.about.bio4}</p>
              <p className="italic text-[var(--color-warm-gray)]">{t.about.bio5}</p>
            </div>
            <a
              href="https://www.imoga.org/en/collection/artists/gul-derman/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 text-[var(--color-water)] underline font-medium text-sm hover:text-[var(--color-charcoal)] transition-colors"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {t.about.imogaLink} →
            </a>
          </div>
        </div>

        {/* More facts go in translations.ts, about.facts */}
        <div id="fun-facts" className="max-w-5xl mx-auto mt-16 p-8 rounded-xl bg-[var(--color-cream)] border border-[var(--color-light-gray)] scroll-mt-24">
          <h3 className="text-2xl font-bold text-[var(--color-charcoal)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {t.about.factsTitle}
          </h3>
          <ul className="space-y-4" style={{ fontFamily: 'var(--font-body)' }}>
            {t.about.facts.map(fact => (
              <li key={fact.text} className="text-[var(--color-charcoal)] leading-relaxed">
                {fact.text}{' '}
                <Link to={`${pathFor({ page: 'works' }, lang)}?k=${fact.category}`} className="text-[var(--color-water)] underline font-medium whitespace-nowrap">
                  {fact.linkLabel} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
