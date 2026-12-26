import { useLanguage } from '../i18n/LanguageContext';

export default function PressSection() {
  const { t } = useLanguage();

  return (
    <section id="press" className="py-20 md:py-28 bg-[var(--color-cream)]">
      <div className="container max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.press.title}
          </h2>
          <p
            className="text-[var(--color-warm-gray)] max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {t.press.subtitle}
          </p>
        </div>

        {/* PhD Thesis highlight */}
        <div className="mb-12 p-8 rounded-xl bg-gradient-to-br from-[var(--color-ivory)] to-[var(--color-cream)] border border-[var(--color-light-gray)]">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-deep-blue)] flex items-center justify-center">
              <svg className="w-6 h-6 text-[var(--color-cream)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <span
                className="text-xs font-medium uppercase tracking-wider text-[var(--color-gold)] mb-1 block"
                style={{ fontFamily: 'var(--font-ui)' }}
              >
                {t.press.phd.title}
              </span>
              <p
                className="text-[var(--color-charcoal)] leading-relaxed"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {t.press.phd.description}
              </p>
            </div>
          </div>
        </div>

        {/* Articles list */}
        <div className="space-y-6">
          {t.press.articles.map((article: { title: string; source: string; description: string; url: string }, idx: number) => (
            <a
              key={idx}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block p-6 rounded-lg border border-[var(--color-light-gray)] hover:border-[var(--color-brass)] hover:shadow-md transition-all group"
            >
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3
                    className="text-lg font-semibold text-[var(--color-charcoal)] group-hover:text-[var(--color-deep-blue)] transition-colors mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {article.title}
                  </h3>
                  <span
                    className="text-xs font-medium uppercase tracking-wider text-[var(--color-gold)] mb-2 block"
                    style={{ fontFamily: 'var(--font-ui)' }}
                  >
                    {article.source}
                  </span>
                  <p
                    className="text-sm text-[var(--color-warm-gray)] leading-relaxed"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    {article.description}
                  </p>
                </div>
                <svg className="w-5 h-5 text-[var(--color-warm-gray)] group-hover:text-[var(--color-gold)] transition-colors flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
