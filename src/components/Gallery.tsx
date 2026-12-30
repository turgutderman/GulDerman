import { useLanguage } from '../i18n/LanguageContext';
import { GROUPS, categoryFrom, groupOf, query, worksIn } from '../lib/catalogue';
import CategoryTabs from './CategoryTabs';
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

        <CategoryTabs active={active} />

        {GROUPS[active] ? GROUPS[active].map((group) => (
          <div key={group.id} className="mb-16">
            <h2 className="text-2xl font-medium mb-6">{lang === 'tr' ? group.labelTr : group.label}</h2>
            <div className="work-grid">
              {works.filter(a => groupOf(GROUPS[active]!, a.id) === group).map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search={query(active)} />)}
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

      </div>
    </section>
  );
}
