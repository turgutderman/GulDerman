import { useLanguage } from '../i18n/LanguageContext';
import { HELD_ARTWORKS, IMOGA_ARTWORKS } from '../lib/catalogue';
import { HOLDERS } from '../lib/private';
import WorkCard from './WorkCard';
import CategoryTabs from './CategoryTabs';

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

        <CategoryTabs active="private" />

        <div className="work-grid">
          {HELD_ARTWORKS.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search="?from=private" label={HOLDERS[artwork.id]?.[lang]} />)}
        </div>

        {/* Works held by IMOGA, pictures kept on this site */}
        <div id="imoga" className="mt-24">
          <h2 className="text-3xl font-medium mb-3">{lang === 'tr' ? 'İMOGA Koleksiyonu' : 'IMOGA Collection'}</h2>
          <p className="text-sm text-[var(--color-warm-gray)] mb-8">
            {t.gallery.imogaNote}{' '}
            <a
              href="https://www.imoga.org/en/collection/artists/gul-derman/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-water)] underline hover:text-[var(--color-charcoal)]"
            >
              {t.gallery.imogaLink}
            </a>
          </p>
          <div className="work-grid">
            {IMOGA_ARTWORKS.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search="?from=private" />)}
          </div>
        </div>
      </div>
    </section>
  );
}
