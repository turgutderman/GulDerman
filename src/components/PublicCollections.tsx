import { useLanguage } from '../i18n/LanguageContext';
import { PUBLIC_ARTWORKS } from '../lib/catalogue';
import { HOLDERS } from '../lib/private';
import CategoryTabs from './CategoryTabs';
import WorkCard from './WorkCard';

export default function PublicCollections() {
  const { lang, t } = useLanguage();

  return (
    <section className="pt-28 md:pt-36 pb-20 bg-[var(--color-cream)] min-h-screen">
      <div className="container">
        <header className="mb-8">
          <p className="eyebrow">{t.gallery.title}</p>
          <h1 className="display-title">{lang === 'tr' ? 'Kamu Koleksiyonları' : 'Public Collections'}</h1>
        </header>
        <CategoryTabs active="public" />
        <div className="work-grid">
          {PUBLIC_ARTWORKS.map(artwork => <WorkCard key={artwork.id} artwork={artwork} search="?from=public" label={HOLDERS[artwork.id]?.[lang] ?? t.gallery.bayreuthName} />)}
        </div>
      </div>
    </section>
  );
}
