import { BAYREUTH_ARTWORKS } from './museum';
import { PRIVATE_ARTWORKS } from './private';
import { ARTWORKS, CATEGORIES, IMOGA_WORKS, type Artwork, type CategoryId } from './artworks';

export const IMOGA_ARTWORKS: Artwork[] = IMOGA_WORKS.map((w) => ({
  ...w, circa: false, edition: null, size: null, painting: false,
}));

// Subsections of the early works, in display order. Works not listed fall into the last one.
export const EARLY_GROUPS = [
  { id: 'vendors', label: 'Street Vendors', labelTr: 'Sokak Satıcıları', ids: ['bm-01', 'gd-874', 'gd-895', 'gd-1175', 'gd-1178', 'gd-n04'] },
  { id: 'village', label: 'Village Life Anatolia', labelTr: 'Anadolu Köy Hayatı', ids: ['gd-849', 'gd-868', 'gd-869', 'gd-873', 'gd-903', 'gd-924', 'gd-966', 'gd-990', 'gd-1005', 'gd-1033', 'gd-n02', 'gd-n05'] },
  { id: 'fishermen', label: 'Fishermen', labelTr: 'Balıkçılar', ids: ['gd-n03', 'gd-904', 'gd-1122'] },
  { id: 'istanbul', label: 'Istanbul', labelTr: 'İstanbul', ids: ['gd-856', 'gd-892', 'gd-916', 'gd-926'] },
  { id: 'other', label: 'Other Early Works', labelTr: 'Diğer Erken Eserler', ids: [] as string[] },
];

export const earlyGroup = (id: string) => EARLY_GROUPS.find(g => g.ids.includes(id)) ?? EARLY_GROUPS[EARLY_GROUPS.length - 1];

export function categoryFrom(search: string): CategoryId {
  const k = new URLSearchParams(search).get('k');
  return CATEGORIES.find(c => c.id === k)?.id ?? 'all';
}

export function worksIn(category: CategoryId): Artwork[] {
  if (category === 'all') return ARTWORKS;
  if (category === 'paintings') return ARTWORKS.filter(a => a.painting);
  const family = ARTWORKS.filter(a => a.category === category);
  // Her 1971 Bayreuth oil and early works in private collections are also listed here.
  if (category !== 'early') return family;
  // Sorted by subsection, so previous / next follows the page.
  const early = [...BAYREUTH_ARTWORKS, ...PRIVATE_ARTWORKS.filter(a => a.category === category), ...family];
  return EARLY_GROUPS.flatMap(g => early.filter(a => earlyGroup(a.id) === g));
}

export const query = (category: CategoryId) => (category === 'all' ? '' : `?k=${category}`);
