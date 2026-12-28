import { useLanguage } from '../i18n/LanguageContext';
import { HOLDERS, PRIVATE_ARTWORKS } from '../lib/private';
import WorkCard from './WorkCard';

export default function PrivateCollections() {
  const { lang, t } = useLanguage();

  return (
    <section className="pt-28 md:pt-36 pb-20 bg-[var(--color-cream)] min-h-screen">
      <div className="container">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="eyebrow">{t.gallery.title}</p>
            <h1 className="display-title">{t.collections.heading}</h1>
          </div>
          <p className="text-sm text-[var(--color-warm-gray)] max-w-[16rem]" style={{ fontFamily: 'var(--font-ui)' }}>
            {t.collections.subtitle}
          </p>
        </header>

        {PRIVATE_ARTWORKS.length ? (
          <div className="work-grid">
            {PRIVATE_ARTWORKS.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} label={HOLDERS[artwork.id]?.[lang]} />)}
          </div>
        ) : (
          <p className="text-lg text-[var(--color-warm-gray)] border-t border-[var(--color-light-gray)] pt-8">{t.collections.soon}</p>
        )}
      </div>
    </section>
  );
}
