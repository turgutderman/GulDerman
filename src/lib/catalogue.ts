import { BAYREUTH_ARTWORKS } from './museum';
import { AWARDS, HOLDERS, PRIVATE_ARTWORKS } from './private';
import { ARTWORKS, CATEGORIES, IMOGA_WORKS, type Artwork, type CategoryId } from './artworks';

export const IMOGA_ARTWORKS: Artwork[] = IMOGA_WORKS.map((w) => ({
  ...w, circa: false, edition: null, size: null, painting: false,
}));

// Subsections of the early works, in display order. Works not listed fall into the last one.
export const EARLY_GROUPS = [
  { id: 'vendors', label: 'Street Vendors', labelTr: 'Sokak Satıcıları', ids: ['bm-01', 'gd-874', 'gd-895', 'gd-1175', 'gd-1178', 'gd-n04'] },
  { id: 'village', label: 'Village Life Anatolia', labelTr: 'Anadolu Köy Hayatı', ids: ['gd-849', 'gd-868', 'gd-869', 'gd-873', 'gd-903', 'gd-924', 'gd-966', 'gd-990', 'gd-1005', 'gd-1033', 'gd-n02', 'gd-n05', 'gd-n06', 'gd-n07', 'gd-n09'] },
  { id: 'fishermen', label: 'Fishermen', labelTr: 'Balıkçılar', ids: ['gd-n03', 'gd-n08', 'gd-n10', 'gd-n12', 'gd-904', 'gd-1122'] },
  { id: 'istanbul', label: 'Istanbul', labelTr: 'İstanbul', ids: ['gd-856', 'gd-892', 'gd-916', 'gd-926', 'gd-n11'] },
  { id: 'other', label: 'Other Early Works', labelTr: 'Diğer Erken Eserler', ids: [] as string[] },
];

export const TRAVEL_GROUPS = [
  { id: 'domestic', label: 'Domestic', labelTr: 'Yurtiçi', ids: ['gd-845', 'gd-934', 'gd-947', 'gd-1007', 'gd-1016', 'gd-1140', 'gd-1141', 'gd-1146', 'gd-1150', 'bozoyuge-dogru-bahar', 'harran-evleri', 'hopa-cay-bahceleri', 'karakus-cendere-koprusu', 'kekova', 'nemrut-ta-gun-dogumu', 'sumela-trabzon'] },
  { id: 'abroad', label: 'Abroad', labelTr: 'Yurtdışı', ids: [] as string[] },
];

// Early Istanbul works sit in both Early Works and Istanbul.
export const ISTANBUL_GROUPS = [
  { id: 'istanbul', label: 'Istanbul', labelTr: 'İstanbul', ids: [] as string[] },
  { id: 'istanbul-fishermen', label: 'Fishermen', labelTr: 'Balıkçılar', ids: ['gd-883', 'gd-886', 'gd-906', 'gd-921', 'gd-1004', 'gd-1015', 'gd-1065', 'gd-1075', 'gd-n08', 'gd-n10', 'gd-n12', 'rumeli-kavaginda-balikcilar', 'uskudarda-balikcilar'] },
  { id: 'istanbul-early', label: 'Istanbul Early Works', labelTr: 'İstanbul Erken Eserler', ids: [...EARLY_GROUPS.find(g => g.id === 'istanbul')!.ids, 'gd-n08', 'gd-n10', 'gd-n12'] },
];

export const GROUPS: Partial<Record<CategoryId, typeof EARLY_GROUPS>> = { early: EARLY_GROUPS, travels: TRAVEL_GROUPS, istanbul: ISTANBUL_GROUPS };

// A work can be named by two subsections of a page; it then shows under both.
export const inGroup = (groups: typeof EARLY_GROUPS, group: typeof EARLY_GROUPS[number], id: string) =>
  group.ids.includes(id) || groupOf(groups, id) === group;

// The group that lists no ids takes the rest.
export const groupOf = (groups: typeof EARLY_GROUPS, id: string) =>
  groups.find(g => g.ids.includes(id)) ?? groups.find(g => !g.ids.length)!;

export function categoryFrom(search: string): CategoryId {
  const k = new URLSearchParams(search).get('k');
  return CATEGORIES.find(c => c.id === k)?.id ?? 'all';
}

// Works added since the site opened, newest first. Add new ids at the top.
const NEW_IDS = ['gd-n15', 'gd-n14', 'gd-n13', 'gd-n12', 'gd-n11', 'gd-n10', 'gd-n09', 'gd-n08', 'gd-n07', 'gd-n06', 'gd-n05', 'gd-n04', 'gd-n03', 'gd-n02', 'gd-n01', 'pc-04', 'pc-02', 'pc-01', 'bm-01'];

// The two main ways into the works: how they were made, and when or what they show.
export const TECHNIQUE_IDS: CategoryId[] = ['oil', 'serigraphy', 'lithography', 'sketches', 'other-technique', 'unrecorded'];
export const SUBJECT_IDS: CategoryId[] = ['early', 'legends', 'istanbul', 'hammam', 'travels', 'other'];
export const ERA_IDS: CategoryId[] = ['y1970', 'y1980', 'y1990'];

function techniqueOf(a: Artwork): CategoryId {
  if (a.category === 'sketches') return 'sketches';
  if (/^(Oil|Acrylic)\b/.test(a.technique ?? '')) return 'oil';
  if (a.technique === 'Screenprint') return 'serigraphy';
  if (a.technique === 'Lithograph') return 'lithography';
  return a.technique ? 'other-technique' : 'unrecorded';
}

// Search ignores capitals and Turkish marks: "uskudar" finds "Üsküdar".
const fold = (s: string) => s.replace(/[ıİ]/g, 'i').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function searchWorks(q: string): Artwork[] {
  const terms = fold(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return worksIn('all').filter(a => {
    const labels = [a.category, techniqueOf(a)].flatMap(id => CATEGORIES.filter(c => c.id === id).flatMap(c => [c.label, c.labelTr]));
    const holder = HOLDERS[a.id];
    const text = fold([a.title, a.titleTr, a.year, a.yearTo, AWARDS[a.id]?.en, AWARDS[a.id]?.tr, a.technique, a.techniqueTr, ...labels, holder?.en, holder?.tr,
      IMOGA_ARTWORKS.includes(a) ? 'IMOGA' : '', BAYREUTH_ARTWORKS.includes(a) ? 'Bayreuth' : ''].join(' '));
    return terms.every(t => text.includes(t));
  });
}

export function worksIn(category: CategoryId): Artwork[] {
  const all = [...ARTWORKS, ...IMOGA_ARTWORKS];
  if (category === 'all') return [...all, ...PRIVATE_ARTWORKS, ...BAYREUTH_ARTWORKS];
  if (category === 'awarded') return worksIn('all').filter(a => AWARDS[a.id]);
  if (category === 'new') {
    const every = [...all, ...PRIVATE_ARTWORKS, ...BAYREUTH_ARTWORKS];
    return NEW_IDS.flatMap(id => every.find(a => a.id === id) ?? []);
  }
  if (TECHNIQUE_IDS.includes(category)) return worksIn('all').filter(a => techniqueOf(a) === category);
  if (ERA_IDS.includes(category)) {
    const from = Number(category.slice(1));
    return worksIn('all').filter(a => a.year !== null && a.year >= (from === 1970 ? 1969 : from) && a.year < from + 10);
  }
  if (category === 'paintings') return all.filter(a => a.painting);
  let works = all.filter(a => a.category === category);
  if (category === 'early') {
    // Her 1971 Bayreuth oil and early works in private collections are also listed here.
    // IMOGA's later prints are not early works.
    works = [...BAYREUTH_ARTWORKS, ...PRIVATE_ARTWORKS.filter(a => a.category === category),
      ...works.filter(a => !IMOGA_ARTWORKS.includes(a) || (a.year ?? 0) <= 1975)];
  }
  if (category === 'istanbul') works = [...works, ...PRIVATE_ARTWORKS.filter(a => a.category === category), ...[...ARTWORKS, ...PRIVATE_ARTWORKS].filter(a => ISTANBUL_GROUPS.find(g => g.id === 'istanbul-early')!.ids.includes(a.id))];
  // Sorted by subsection, so previous / next follows the page.
  const groups = GROUPS[category];
  return groups ? groups.flatMap(g => works.filter(a => groupOf(groups, a.id) === g)) : works;
}

// Works in private collections. Those also in the family list keep their gallery sections.
export const HELD_ARTWORKS: Artwork[] = [...PRIVATE_ARTWORKS, ...ARTWORKS.filter(a => a.id === 'gd-1140')];
export const PRIVATE_LIST: Artwork[] = [...HELD_ARTWORKS, ...IMOGA_ARTWORKS];

// Works in museums and other public institutions.
export const PUBLIC_ARTWORKS: Artwork[] = ['bm-01', 'gd-1140', 'gd-n03'].flatMap(
  id => [...BAYREUTH_ARTWORKS, ...HELD_ARTWORKS].find(a => a.id === id) ?? []);

// A bare /works is the overview of categories, so every list, "all" included, carries its name.
export const query = (category: CategoryId) => `?k=${category}`;
