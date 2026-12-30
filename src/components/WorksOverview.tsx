import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Artwork, CategoryId } from '../lib/artworks';
import { HELD_ARTWORKS, PUBLIC_ARTWORKS, worksIn } from '../lib/catalogue';
import { Link } from '../lib/router';
import { useTabs } from './CategoryTabs';

// The front of Works: each list once, shown by one of its own works.
export default function WorksOverview() {
  const { t } = useLanguage();
  const used = new Set<string>();
  const cards = useTabs().map(tab => {
    const works: Artwork[] = tab.id === 'private' ? HELD_ARTWORKS : tab.id === 'public' ? PUBLIC_ARTWORKS : worksIn(tab.id as CategoryId);
    const example = works.find(a => !used.has(a.id)) ?? works[0];
    used.add(example.id);
    return { ...tab, example };
  });

  return (
    <section className="pt-28 md:pt-36 pb-20 bg-[var(--color-cream)] min-h-screen">
      <div className="container">
        <header className="mb-8">
          <p className="eyebrow">{t.gallery.title}</p>
          <h1 className="display-title">{t.gallery.heading}</h1>
        </header>
        <div className="overview-grid">
          {cards.map(card => (
            <Link key={card.id} to={card.to} className="overview-card" style={{ '--tab': card.color } as CSSProperties}>
              <img src={card.example.thumbnail} alt="" loading="lazy" />
              <span>{card.label} <b aria-hidden="true">→</b></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
