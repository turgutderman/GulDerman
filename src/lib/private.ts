import type { Artwork } from './artworks';

// Works in private collections. Kept apart from the generated catalogue.
export const PRIVATE_ARTWORKS: Artwork[] = [
  {
    id: 'pc-01',
    title: 'Untitled',
    titleTr: 'İsimsiz',
    year: 1982,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'other',
    painting: true,
    image: '/works/pc-01.jpg',
    thumbnail: '/works/pc-01-t.jpg',
  },
];

// Owner names, only where the family has said to show them.
export const HOLDERS: Record<string, { en: string; tr: string }> = {
  'pc-01': { en: 'Süha Keymen Collection', tr: 'Süha Keymen Koleksiyonu' },
};
