import { useLanguage } from '../i18n/LanguageContext';

export default function Inquiries() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-20 md:py-28 bg-[var(--color-ivory)]">
      <div className="container max-w-2xl text-center">
        <h2
          className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {t.inquiries.title}
        </h2>
        <p className="text-[var(--color-charcoal)] leading-relaxed mb-6" style={{ fontFamily: 'var(--font-body)' }}>
          {t.inquiries.text}
        </p>
        <a
          href="mailto:info@derman.biz"
          className="inline-block px-5 py-2 rounded-full border border-[var(--color-gold)] text-[var(--color-charcoal)] hover:bg-[var(--color-gold)] hover:text-white transition-colors"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          info@derman.biz
        </a>
      </div>
    </section>
  );
}
