import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS, CATEGORIES, type CategoryId, type Artwork } from '../lib/artworks';
import Lightbox from './Lightbox';

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'all'
    ? ARTWORKS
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
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={artwork.thumbnail}
                  alt={lang === 'tr' && artwork.titleTr ? artwork.titleTr : artwork.title}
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
                  {lang === 'tr' && artwork.titleTr ? artwork.titleTr : artwork.title}
                </h3>
                <p
                  className="text-xs text-[var(--color-warm-gray)]"
                  style={{ fontFamily: 'var(--font-ui)' }}
                >
                  {artwork.year} · {lang === 'tr' && artwork.techniqueTr ? artwork.techniqueTr : artwork.technique}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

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
