import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES } from '../lib/artworks';
import { query } from '../lib/catalogue';
import { TAB_COLORS } from '../lib/colors';
import { Link, pathFor } from '../lib/router';

// Every list under Works, with its tab. "All Works" and "New Additions" lead.
export function useTabs() {
  const { lang } = useLanguage();
  const works = pathFor({ page: 'works' }, lang);
  return [
    ...CATEGORIES.map(c => ({ id: c.id as string, label: lang === 'tr' ? c.labelTr : c.label, to: works + query(c.id) })),
    { id: 'private', label: lang === 'tr' ? 'Özel Koleksiyonlar' : 'Private Collections', to: pathFor({ page: 'private' }, lang) },
    { id: 'public', label: lang === 'tr' ? 'Kamu Koleksiyonları' : 'Public Collections', to: pathFor({ page: 'public' }, lang) },
  ].map((tab, i) => ({ ...tab, color: TAB_COLORS[i % TAB_COLORS.length] }));
}

export default function CategoryTabs({ active }: { active: string }) {
  const { t } = useLanguage();
  return (
    <nav className="flex flex-wrap gap-2 mb-10" aria-label={t.gallery.filters}>
      {useTabs().map(tab => (
        <Link key={tab.id} to={tab.to} className="cat-tab" style={{ '--tab': tab.color } as CSSProperties} aria-current={active === tab.id ? 'page' : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
