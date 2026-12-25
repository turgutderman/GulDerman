import { useEffect, useRef } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS } from '../lib/artworks';
import { DIMS } from '../lib/dims';
import { workTitle, workLine } from '../lib/format';
import { Link, pathFor } from '../lib/router';

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const art = ARTWORKS.find(a => a.id === 'gd-1129') || ARTWORKS[0];
  const [width, height] = DIMS[art.thumbnail] ?? [4, 5];
  const ref = useRef<HTMLElement>(null);

  // A slow drift of the water lines on wide screens; off when motion is reduced.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 800px)').matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ref.current?.style.setProperty('--drift', String(Math.min(window.scrollY, 900))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section id="home" ref={ref} className="hero">
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-line" aria-hidden="true" />
      {[0, 1, 2].map(i => (
        <svg key={i} className={`hero-water hero-water-${i}`} viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 40 C150 10 250 70 400 40 S650 10 800 40 S1050 70 1200 40" />
        </svg>
      ))}

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Gül Derman · {t.hero.subtitle}</p>
          <h1>{t.hero.headline1}<br />{t.hero.headline2}</h1>
          <p className="hero-tagline">{t.hero.tagline}</p>
          <Link to={pathFor({ page: 'works' }, lang)} className="text-link">{t.hero.cta} →</Link>
        </div>
        <Link to={pathFor({ page: 'work', id: art.id }, lang)} className="hero-art">
          <img src={art.image} alt={workTitle(art, lang)} width={width} height={height} />
          <span>{workTitle(art, lang)}<br />{workLine(art, lang)}</span>
        </Link>
      </div>
    </section>
  );
}
