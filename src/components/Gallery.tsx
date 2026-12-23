import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS, CATEGORIES, IMOGA_WORKS, type CategoryId, type Artwork } from '../lib/artworks';
import { workTitle, workLine } from '../lib/format';
import Lightbox from './Lightbox';

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imogaIndex, setImogaIndex] = useState<number | null>(null);
  const imogaArtworks: Artwork[] = IMOGA_WORKS.map((w) => ({
    ...w, circa: false, edition: null, size: null, painting: false,
  }));

  const filtered = activeCategory === 'all'
    ? ARTWORKS
    : activeCategory === 'paintings'
      ? ARTWORKS.filter(a => a.painting)
      : ARTWORKS.filter(a => a.category === activeCategory);

  const openLightbox = (artwork: Artwork) => {
    const idx = filtered.findIndex(a => a.id === artwork.id);
    setLightboxIndex(idx);
  };

  return (
    <section id="gallery" className="py-20 md:py-28">
      <div className="container">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold text-[var(--color-charcoal)] mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.gallery.title}
          </h2>
          <p
            className="text-[var(--color-warm-gray)] max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? 'bg-[var(--color-deep-blue)] text-[var(--color-cream)]'
                  : 'bg-transparent border border-[var(--color-light-gray)] text-[var(--color-warm-gray)] hover:border-[var(--color-gold)] hover:text-[var(--color-gold)]'
              }`}
              style={{ fontFamily: 'var(--font-ui)' }}
            >
              {lang === 'tr' ? cat.labelTr : cat.label}
            </button>
          ))}
        </div>

        {/* Artwork grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((artwork) => (
            <div
              key={artwork.id}
              className="group cursor-pointer card-lift rounded-lg overflow-hidden bg-white shadow-sm"
              onClick={() => openLightbox(artwork)}
            >
              <div className="relative aspect-[4/5] bg-[var(--color-ivory)] overflow-hidden">
                <img
                  src={artwork.thumbnail}
                  alt={workTitle(artwork, lang)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(42,36,32,0.6)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-medium uppercase tracking-wider" style={{ fontFamily: 'var(--font-ui)' }}>
                    {t.gallery.viewLarger}
                  </span>
                </div>
              </div>
              <div className="p-3 md:p-4">
                <h3
                  className="text-sm md:text-base font-semibold text-[var(--color-charcoal)] leading-tight mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {workTitle(artwork, lang)}
                </h3>
                <p
                  className="text-xs text-[var(--color-warm-gray)]"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {workLine(artwork, lang)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[var(--color-warm-gray)] mt-6" style={{ fontFamily: 'var(--font-ui)' }}>
          {filtered.length} {t.gallery.count}
        </p>

        {/* Works held by IMOGA, pictures kept on this site */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3
            className="text-2xl font-bold text-[var(--color-charcoal)] mb-3 text-center"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.gallery.imogaTitle}
          </h3>
          <p className="text-sm text-[var(--color-warm-gray)] text-center mb-8" style={{ fontFamily: 'var(--font-body)' }}>
            {t.gallery.imogaNote}{' '}
            <a
              href="https://www.imoga.org/en/collection/artists/gul-derman/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-deep-blue)] hover:text-[var(--color-gold)] underline"
            >
              {t.gallery.imogaLink}
            </a>
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {imogaArtworks.map((artwork, idx) => (
              <div
                key={artwork.id}
                className="group cursor-pointer card-lift rounded-lg overflow-hidden bg-white shadow-sm"
                onClick={() => setImogaIndex(idx)}
              >
                <div className="relative aspect-[4/5] bg-[var(--color-ivory)] overflow-hidden">
                  <img
                    src={artwork.thumbnail}
                    alt={workTitle(artwork, lang)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-3 md:p-4">
                  <h4
                    className="text-sm md:text-base font-semibold text-[var(--color-charcoal)] leading-tight mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {workTitle(artwork, lang)}
                  </h4>
                  <p className="text-xs text-[var(--color-warm-gray)]" style={{ fontFamily: 'var(--font-ui)' }}>
                    {workLine(artwork, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {imogaIndex !== null && (
        <Lightbox
          artworks={imogaArtworks}
          currentIndex={imogaIndex}
          onClose={() => setImogaIndex(null)}
          onNavigate={(idx) => setImogaIndex(idx)}
        />
      )}

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          artworks={filtered}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(idx) => setLightboxIndex(idx)}
        />
      )}
    </section>
  );
}
