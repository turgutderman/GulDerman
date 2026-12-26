import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[var(--color-navy)] text-[var(--color-cream)] py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Col 1: Brand */}
          <div>
            <img src="/GulDerman_Logo_E_Horizontal_CreamOnDark_2026_12_26.svg" alt="Gül Derman (1942–1994)" width={445} height={140} className="h-20 w-auto -ml-3 mb-3" />
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              {t.footer.legacy}
            </p>
          </div>

          {/* Col 2: Links */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.12em] text-[var(--color-brass)] mb-4 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {t.footer.links}
            </h4>
            <div className="space-y-2" style={{ fontFamily: 'var(--font-ui)' }}>
              <a
                href="https://www.imoga.org/en/collection/artists/gul-derman/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-[var(--color-brass)] transition-colors"
              >
                {t.footer.imoga}
              </a>
              <a
                href="https://www.imoga.org/en/collection/artists/gul-derman/techniques/07"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm hover:text-[var(--color-brass)] transition-colors"
              >
                {t.footer.imogaSerigraphy}
              </a>
            </div>
          </div>

          {/* Col 3: About */}
          <div>
            <h4
              className="text-xs uppercase tracking-[0.12em] text-[var(--color-brass)] mb-4 font-semibold"
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {t.footer.builtWith}
            </h4>
            <p className="text-sm leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
              {t.footer.about}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(203,157,93,0.35)] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-2">
          <span className="text-xs text-[#C9CFCB]" style={{ fontFamily: 'var(--font-ui)' }}>
            {t.footer.rights}
          </span>
          <span className="text-xs italic text-[#C9CFCB]" style={{ fontFamily: 'var(--font-ui)' }}>
            {t.footer.note}
          </span>
          <span className="text-xs text-[#C9CFCB]" style={{ fontFamily: 'var(--font-ui)' }}>
            gulderman.org
          </span>
        </div>
      </div>
    </footer>
  );
}
