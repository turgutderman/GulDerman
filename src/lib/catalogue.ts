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
  return ARTWORKS.filter(a => a.category === category);
}

export const query = (category: CategoryId) => (category === 'all' ? '' : `?k=${category}`);
