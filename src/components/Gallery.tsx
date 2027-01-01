import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { CategoryId } from '../lib/artworks';
import { GROUPS, categoryFrom, inGroup, query, searchWorks, worksIn } from '../lib/catalogue';
import { Link } from '../lib/router';
import CategoryTabs, { useTabs, type Main } from './CategoryTabs';
import WorkCard from './WorkCard';
import Ribbon from './Ribbon';
import { AWARDS } from '../lib/private';

// One page for all of Works: the front (one example per category), a list, or search results.
export default function Gallery({ search }: { search: string }) {
  const { lang, t } = useLanguage();
  const tabs = useTabs();
  const params = new URLSearchParams(search);
  const term = params.get('q')?.trim() ?? '';
  const front = !term && !params.has('k');
  const main: Main = params.get('by') === 'subject' ? 'subject' : 'technique';
  const active = term || front ? '' : categoryFrom(search);
  const works = term ? searchWorks(term) : front ? [] : worksIn(active as CategoryId);
  const cardQuery = term ? `?q=${encodeURIComponent(term)}` : query(active as CategoryId);
  const groups = active ? GROUPS[active as CategoryId] : undefined;

  const used = new Set<string>();
  const overview = !front ? [] : (main === 'technique' ? tabs.technique : [...tabs.subject, ...tabs.era]).flatMap(tab => {
    const list = worksIn(tab.id as CategoryId);
    const example = list.find(a => !used.has(a.id)) ?? list[0];
    if (!example) return [];
    used.add(example.id);
    return [{ ...tab, example }];
  });

  return (
    <section id="gallery" className="pt-28 md:pt-36 pb-20 bg-[var(--color-cream)] min-h-screen">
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

        <CategoryTabs active={active} main={front ? main : undefined} rows={!front} />

        {front ? (
          <div className="overview-grid">
            {overview.map(card => (
              <Link key={card.id} to={card.to} className="overview-card" style={{ '--tab': card.color } as CSSProperties}>
                <div className="relative">
                  <img src={card.example.thumbnail} alt="" loading="lazy" />
                  {AWARDS[card.example.id] && <Ribbon onPicture label={AWARDS[card.example.id][lang]} />}
                </div>
                <span>{card.label} <b aria-hidden="true">→</b></span>
              </Link>
            ))}
          </div>
        ) : groups ? groups.map((group) => (
          <div key={group.id} className="mb-16">
            <h2 className="text-2xl font-medium mb-6">{lang === 'tr' ? group.labelTr : group.label}</h2>
            <div className="work-grid">
              {works.filter(a => inGroup(groups, group, a.id)).map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search={cardQuery} />)}
            </div>
          </div>
        )) : (
          <div className="work-grid">
            {works.map((artwork) => <WorkCard key={artwork.id} artwork={artwork} search={cardQuery} />)}
          </div>
        )}

        {!front && (
          <p role="status" className="text-center text-xs text-[var(--color-warm-gray)] mt-8" style={{ fontFamily: 'var(--font-ui)' }}>
            {works.length} {t.gallery.count}
          </p>
        )}
      </div>
    </section>
  );
}
