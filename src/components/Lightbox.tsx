import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Artwork } from '../lib/artworks';
import { workTitle, workYear, workTechnique } from '../lib/format';

interface LightboxProps {
  artworks: Artwork[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ artworks, currentIndex, onClose, onNavigate }: LightboxProps) {
  const { lang, t } = useLanguage();
  const artwork = artworks[currentIndex];

  const goNext = useCallback(() => {
    if (currentIndex < artworks.length - 1) onNavigate(currentIndex + 1);
  }, [currentIndex, artworks.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) onNavigate(currentIndex - 1);
  }, [currentIndex, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, goNext, goPrev]);

  if (!artwork) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[rgba(15,12,10,0.95)] flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 md:p-6">
        <span
          className="text-white/60 text-xs uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {currentIndex + 1} / {artworks.length}
        </span>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors p-2"
          aria-label={t.lightbox.close}
        >
          <X size={24} />
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center relative px-4 md:px-16">
        {/* Previous button */}
        {currentIndex > 0 && (
          <button
            onClick={goPrev}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2"
            aria-label={t.lightbox.previous}
          >
            <ChevronLeft size={36} />
          </button>
        )}

        {/* Image */}
        <img
          src={artwork.image}
          alt={workTitle(artwork, lang)}
          className="max-h-[70vh] max-w-full object-contain rounded-sm shadow-2xl"
        />

        {/* Next button */}
        {currentIndex < artworks.length - 1 && (
          <button
            onClick={goNext}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-2"
            aria-label={t.lightbox.next}
          >
            <ChevronRight size={36} />
          </button>
        )}
      </div>

      {/* Bottom info */}
      <div className="p-4 md:p-6 text-center">
        <h3
          className="text-white text-lg md:text-xl font-semibold mb-1"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {workTitle(artwork, lang)}
        </h3>
        {artwork.title !== artwork.titleTr && (
          <p className="text-white/50 text-sm italic mb-1" style={{ fontFamily: 'var(--font-body)' }}>
            {lang === 'tr' ? artwork.title : artwork.titleTr}
          </p>
        )}
        <p
          className="text-white/60 text-sm"
          style={{ fontFamily: 'var(--font-ui)' }}
        >
          {[
            workYear(artwork, lang),
            workTechnique(artwork, lang),
            artwork.edition && `${t.gallery.edition}: ${artwork.edition}`,
            artwork.size && `${t.gallery.size}: ${artwork.size}`,
          ].filter(Boolean).join(' · ')}
        </p>
      </div>
    </div>
  );
}
