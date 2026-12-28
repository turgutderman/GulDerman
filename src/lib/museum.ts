import type { Artwork } from './artworks';

// Works in the Bayreuth City Museum. Kept apart from the generated catalogue.
export const BAYREUTH_ARTWORKS: Artwork[] = [
  {
    id: 'bm-01',
    title: 'Untitled (Street Vendors)',
    titleTr: 'İsimsiz (Sokak Satıcıları)',
    year: 1971,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'early',
    painting: true,
    image: '/works/bm-01.jpg',
    thumbnail: '/works/bm-01-t.jpg',
  },
];
