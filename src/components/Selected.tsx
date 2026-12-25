import { useLanguage } from '../i18n/LanguageContext';
import { ARTWORKS } from '../lib/artworks';
import { Link, pathFor } from '../lib/router';
import WorkCard from './WorkCard';

// The works Gece's proposal shows on its gallery screen.
const IDS = ['gd-1034', 'gd-959', 'gd-1148', 'gd-882'];

export default function Selected() {
  const { lang, t } = useLanguage();
  const works = IDS.flatMap(id => ARTWORKS.filter(a => a.id === id));
  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#f7f5f0]">
      <div className="container">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">{t.gallery.title}</p>
            <h2 className="display-title">{t.gallery.heading}</h2>
          </div>
          <Link to={pathFor({ page: 'works' }, lang)} className="text-link">{t.gallery.filterAll} →</Link>
        </div>
        <div className="work-grid">
          {works.map(a => <WorkCard key={a.id} artwork={a} />)}
        </div>
      </div>
    </section>
  );
}
