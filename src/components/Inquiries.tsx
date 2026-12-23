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
        {/* PREVIEW: the contact address is still to come from the family. */}
        <p className="inline-block px-4 py-2 rounded-full border border-dashed border-[var(--color-gold)] text-sm text-[var(--color-warm-gray)]" style={{ fontFamily: 'var(--font-ui)' }}>
          {t.inquiries.pending}
        </p>
      </div>
    </section>
  );
}
