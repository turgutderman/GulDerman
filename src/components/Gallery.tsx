import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES } from '../lib/artworks';
import { EARLY_GROUPS, IMOGA_ARTWORKS, categoryFrom, earlyGroup, query, worksIn } from '../lib/catalogue';
import { navigate, pathFor } from '../lib/router';
import { BAYREUTH_ARTWORKS } from '../lib/museum';
import WorkCard from './WorkCard';

export default function Gallery({ search }: { search: string }) {
  const { lang, t } = useLanguage();
  const active = categoryFrom(search);
  const works = worksIn(active);

  return (
    <section id="gallery" className="pt-28 md:pt-36 pb-20 bg-[var(--color-cream)]">
      <div className="container">
        <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow">{t.gallery.title}</p>
            <h1 className="display-title">{t.gallery.heading}</h1>
          </div>
          <p className="text-sm text-[var(--color-warm-gray)] max-w-[16rem]" style={{ fontFamily: 'var(--font-ui)' }}>
            {t.gallery.subtitle}
          </p>
        </header>

        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label={t.gallery.filters}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              aria-pressed={active === cat.id}
              onClick={() => navigate(pathFor({ page: 'works' }, lang) + query(cat.id), { replace: true, keepScroll: true })}
              className="filter-pill"
            >
              {lang === 'tr' ? cat.labelTr : cat.label}
            </button>
          ))}
        </div>

        {active === 'early' ? EARLY_GROUPS.map((group) => (
          <div key={group.id} className="mb-16">
            <h2 className="text-2xl font-medium mb-6">{lang === 'tr' ? group.labelTr : group.label}</h2>
            <div className="work-grid">
              {works.filter(a => earlyGroup(a.id) === group).map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search={query(active)} />)}
            </div>
          </div>
        )) : (
          <div className="work-grid">
            {works.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search={query(active)} />)}
          </div>
        )}

        <p className="text-center text-xs text-[var(--color-warm-gray)] mt-8" style={{ fontFamily: 'var(--font-ui)' }}>
          {works.length} {t.gallery.count}
        </p>

        {/* Works held by the Bayreuth City Museum */}
        <div id="bayreuth" className="mt-24">
          <h2 className="text-3xl font-medium mb-8">{t.gallery.bayreuthTitle}</h2>
          <div className="work-grid">
            {BAYREUTH_ARTWORKS.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} />)}
          </div>
        </div>

        {/* Works held by IMOGA, pictures kept on this site */}
        <div id="imoga" className="mt-24">
          <h2 className="text-3xl font-medium mb-3">{t.gallery.imogaTitle}</h2>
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
            {IMOGA_ARTWORKS.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
