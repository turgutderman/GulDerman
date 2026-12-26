import { useEffect, useCallback, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Artwork } from '../lib/artworks';
import { ZOOM } from '../lib/zoom';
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

  const large = artwork && ZOOM[artwork.id];
  // Which work is zoomed, and where it was clicked (0-1), so that spot stays in view.
  const [zoomed, setZoomed] = useState<{ id: string; x: number; y: number } | null>(null);
  const isZoomed = !!large && zoomed?.id === artwork.id;
  const pane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = pane.current;
    if (!el || !zoomed) return;
    el.scrollLeft = zoomed.x * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = zoomed.y * el.scrollHeight - el.clientHeight / 2;
  }, [zoomed]);

  const goNext = useCallback(() => {
    if (currentIndex < artworks.length - 1) onNavigate(currentIndex + 1);
  }, [currentIndex, artworks.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) onNavigate(currentIndex - 1);
  }, [currentIndex, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) setZoomed(null);
        else onClose();
        return;
      }
      // While zoomed, the arrow keys move around the picture.
      if (isZoomed) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, goNext, goPrev, isZoomed]);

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
        <div className="flex items-center gap-2">
          {large && (
            <button
              onClick={() => setZoomed({ id: artwork.id, x: 0.5, y: 0.5 })}
              className="text-white/70 hover:text-white transition-colors p-2"
              aria-label={t.lightbox.zoomIn}
              title={t.lightbox.zoomIn}
            >
              <ZoomIn size={22} />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white transition-colors p-2"
            aria-label={t.lightbox.close}
          >
            <X size={24} />
          </button>
        </div>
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
          className={`max-h-[70vh] max-w-full object-contain rounded-sm shadow-2xl${large ? ' cursor-zoom-in' : ''}`}
          onClick={large ? (e) => {
            const box = e.currentTarget.getBoundingClientRect();
            setZoomed({ id: artwork.id, x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height });
          } : undefined}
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

      {/* Zoomed picture: the large file is only fetched here */}
      {isZoomed && large && (
        <div className="absolute inset-0 z-10 bg-[rgb(15,12,10)]">
          <div ref={pane} className="w-full h-full overflow-auto overscroll-contain flex">
            <img
              src={`/works/zoom/${artwork.id}.webp`}
              alt={workTitle(artwork, lang)}
              onClick={() => setZoomed(null)}
              className="m-auto max-w-none shrink-0 cursor-zoom-out"
              style={{
                width: large[0] / Math.min(window.devicePixelRatio || 1, 1.5),
                aspectRatio: `${large[0]} / ${large[1]}`,
                // the page-size picture stands in until the large one arrives
                background: `url(${artwork.image}) center / 100% 100% no-repeat`,
              }}
            />
          </div>
          <button
            onClick={() => setZoomed(null)}
            className="absolute top-4 right-4 md:top-6 md:right-6 rounded-full bg-black/60 text-white p-2"
            aria-label={t.lightbox.zoomOut}
            title={t.lightbox.zoomOut}
          >
            <ZoomOut size={22} />
          </button>
        </div>
      )}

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
