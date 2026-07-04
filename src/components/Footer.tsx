import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[var(--color-navy)] text-[rgba(253,248,240,0.7)] py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Col 1: Brand */}
          <div>
            <h3
              className="text-2xl font-bold text-[rgba(253,248,240,0.95)] mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Gül Derman
            </h3>
            <p
              className="text-xs uppercase tracking-[0.12em] text-[var(--color-gold)] mb-4"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              1942 – 1994
            </p>
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              {t.footer.legacy}
            </p>
          </div>

          {/* Col 2: Links */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.12em] text-[rgba(253,248,240,0.4)] mb-4 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              Links
            </h4>
            <div className="space-y-2" style={{ fontFamily: 'var(--font-ui)' }}>
              <a
                href="https://www.imoga.org/en/collection/artists/gul-derman/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-[var(--color-gold)] transition-colors"
              >
                {t.footer.imoga}
              </a>
              <a
                href="https://www.imoga.org/en/collection/artists/gul-derman/techniques/07"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-[var(--color-gold)] transition-colors"
              >
                IMOGA Serigraphy Collection
              </a>
              <a
                href="https://gulderman.org"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-[var(--color-gold)] transition-colors"
              >
                gulderman.org (WordPress)
              </a>
            </div>
          </div>

          {/* Col 3: About */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.12em] text-[rgba(253,248,240,0.4)] mb-4 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {t.footer.builtWith}
            </h4>
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              Painter, lithographer, and printmaker whose vibrant serigraphs captured Istanbul, Anatolia, and the world through a modernist lens.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.08)] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <span className="text-xs text-[rgba(253,248,240,0.3)]" style={{ fontFamily: 'var(--font-ui)' }}>
            {t.footer.rights}
          </span>
          <span className="text-xs text-[rgba(253,248,240,0.3)]" style={{ fontFamily: 'var(--font-ui)' }}>
            gulderman.org
          </span>
        </div>
      </div>
    </footer>
  );
}
