import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS, CATEGORIES } from '../lib/artworks';
import { query } from '../lib/catalogue';
import { Link, pathFor } from '../lib/router';
import WorkCard from './WorkCard';

// One work from each era; each card opens inside its own group.
const ERAS = [
  { era: 'early', id: 'gd-928' },
  { era: 'hammam', id: 'gd-935' },
  { era: 'istanbul', id: 'gd-883' },
  { era: 'travels', id: 'gd-947' },
  { era: 'legends', id: 'gd-1107' },
] as const;

export default function Selected() {
  const { lang, t } = useLanguage();
  const works = ERAS.flatMap(({ era, id }) => {
    const cat = CATEGORIES.find(c => c.id === era)!;
    return ARTWORKS.filter(a => a.id === id).map(art => ({ art, era, label: lang === 'tr' ? cat.labelTr : cat.label }));
  });
  return (
    <section id="gallery" className="py-14 md:py-20 bg-[var(--color-cream)]">
      <div className="container">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">{t.gallery.title}</p>
            <h2 className="display-title">{t.gallery.heading}</h2>
          </div>
          <Link to={pathFor({ page: 'works' }, lang) + '?k=all'} className="text-link">{t.gallery.filterAll} →</Link>
        </div>
        <div className="work-grid era-grid">
          {works.map(w => <WorkCard key={w.art.id} artwork={w.art} label={w.label} search={query(w.era)} />)}
        </div>
      </div>
    </section>
  );
}
