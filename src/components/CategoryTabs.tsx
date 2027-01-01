import type { CSSProperties } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES, type CategoryId } from '../lib/artworks';
import { ERA_IDS, SUBJECT_IDS, TECHNIQUE_IDS, query } from '../lib/catalogue';
import { TAB_COLORS } from '../lib/colors';
import { Link, navigate, pathFor } from '../lib/router';

export type Main = 'technique' | 'subject';
export const mainOf = (id: string): Main | null =>
  (TECHNIQUE_IDS as string[]).includes(id) ? 'technique'
    : ([...SUBJECT_IDS, ...ERA_IDS] as string[]).includes(id) ? 'subject' : null;

export function useTabs() {
  const { lang } = useLanguage();
  const works = pathFor({ page: 'works' }, lang);
  const colored = <T,>(tabs: T[]) => tabs.map((tab, i) => ({ ...tab, color: TAB_COLORS[i % TAB_COLORS.length] }));
  const of = (ids: CategoryId[]) => colored(ids.map(id => {
    const c = CATEGORIES.find(x => x.id === id)!;
    return { id: id as string, label: lang === 'tr' ? c.labelTr : c.label, to: works + query(id) };
  }));
  return {
    // Whole lists, always in view.
    lists: colored([
      ...CATEGORIES.filter(c => c.id === 'all' || c.id === 'new' || c.id === 'awarded').map(c => ({ id: c.id as string, label: lang === 'tr' ? c.labelTr : c.label, to: works + query(c.id) })),
      { id: 'private', label: lang === 'tr' ? 'Özel Koleksiyonlar' : 'Private Collections', to: pathFor({ page: 'private' }, lang) },
      { id: 'public', label: lang === 'tr' ? 'Kamu Koleksiyonları' : 'Public Collections', to: pathFor({ page: 'public' }, lang) },
    ]),
    mains: [
      { id: 'technique' as Main, label: lang === 'tr' ? 'Sanat Tekniği' : 'Art Technique', to: `${works}?by=technique` },
      { id: 'subject' as Main, label: lang === 'tr' ? 'Dönem ve Konu' : 'Era & Subject', to: `${works}?by=subject` },
    ],
    technique: of(TECHNIQUE_IDS),
    subject: of(SUBJECT_IDS),
    era: of(ERA_IDS),
  };
}

type Tab = { id: string; label: string; to: string; color: string };

function Row({ tabs, active, label }: { tabs: Tab[]; active: string; label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {label && <span className="eyebrow !mb-0 mr-1">{label}</span>}
      {tabs.map(tab => (
        <Link key={tab.id} to={tab.to} className="cat-tab" style={{ '--tab': tab.color } as CSSProperties} aria-current={active === tab.id ? 'page' : undefined}>
          {tab.label}
        </Link>
      ))}
    </div>
  );
}

function SearchBar() {
  const { lang } = useLanguage();
  const term = new URLSearchParams(window.location.search).get('q');
  const label = lang === 'tr' ? 'Eserlerde ara: ad, yıl, teknik, konu…' : 'Search works: title, year, technique, subject…';
  return (
    <input
      type="search" className="search" aria-label={label} placeholder={label}
      value={term ?? ''} autoFocus={term !== null}
      onFocus={e => e.target.setSelectionRange(e.target.value.length, e.target.value.length)}
      onChange={e => {
        const works = pathFor({ page: 'works' }, lang);
        const value = e.target.value;
        navigate(value ? `${works}?q=${encodeURIComponent(value)}` : works, { replace: true, keepScroll: true });
      }}
    />
  );
}

export default function CategoryTabs({ active, main = mainOf(active), rows = true }: { active: string; main?: Main | null; rows?: boolean }) {
  const { lang, t } = useLanguage();
  const tabs = useTabs();
  return (
    <div className="mb-10">
      <SearchBar />
      <nav aria-label={t.gallery.filters}>
        <Row tabs={tabs.lists} active={active} />
        <div className="main-tabs mt-5">
          {tabs.mains.map(m => <Link key={m.id} to={m.to} className="main-tab" aria-current={main === m.id}>{m.label}</Link>)}
        </div>
        {rows && main === 'technique' && <Row tabs={tabs.technique} active={active} />}
        {rows && main === 'subject' && (
          <>
            <Row tabs={tabs.subject} active={active} label={lang === 'tr' ? 'Konu' : 'Subject'} />
            <Row tabs={tabs.era} active={active} label={lang === 'tr' ? 'Dönem' : 'Era'} />
          </>
        )}
      </nav>
    </div>
  );
}
