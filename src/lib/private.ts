import type { Artwork } from './artworks';

// Works in private collections. No owner is named. Kept apart from the generated catalogue.
export const PRIVATE_ARTWORKS: Artwork[] = [
  {
    id: 'pc-01',
    title: 'Untitled',
    titleTr: 'İsimsiz',
    year: null,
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
