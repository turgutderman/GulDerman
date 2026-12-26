import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS } from '../lib/artworks';
import { DIMS } from '../lib/dims';
import { workTitle, workLine } from '../lib/format';
import { Link, pathFor } from '../lib/router';

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const art = ARTWORKS.find(a => a.id === 'gd-1129') || ARTWORKS[0];
  const [width, height] = DIMS[art.thumbnail] ?? [4, 5];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{t.hero.subtitle}</p>
          <h1>Gül Derman</h1>
          <p className="hero-known">{t.hero.known}</p>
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
