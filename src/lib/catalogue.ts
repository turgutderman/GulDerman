import { BAYREUTH_ARTWORKS } from './museum';
import { PRIVATE_ARTWORKS } from './private';
import { ARTWORKS, CATEGORIES, IMOGA_WORKS, type Artwork, type CategoryId } from './artworks';

export const IMOGA_ARTWORKS: Artwork[] = IMOGA_WORKS.map((w) => ({
  ...w, circa: false, edition: null, size: null, painting: false,
}));

export function categoryFrom(search: string): CategoryId {
  const k = new URLSearchParams(search).get('k');
  return CATEGORIES.find(c => c.id === k)?.id ?? 'all';
}

export function worksIn(category: CategoryId): Artwork[] {
  if (category === 'all') return ARTWORKS;
  if (category === 'paintings') return ARTWORKS.filter(a => a.painting);
  const family = ARTWORKS.filter(a => a.category === category);
  // Her 1971 Bayreuth oil and early works in private collections are also listed here.
  return category === 'early'
    ? [...BAYREUTH_ARTWORKS, ...PRIVATE_ARTWORKS.filter(a => a.category === category), ...family]
    : family;
}

export const query = (category: CategoryId) => (category === 'all' ? '' : `?k=${category}`);
