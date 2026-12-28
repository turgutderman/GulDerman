import type { Artwork } from './artworks';

// Works in the Bayreuth City Museum. Kept apart from the generated catalogue.
export const BAYREUTH_ARTWORKS: Artwork[] = [
  {
    id: 'bm-01',
    title: 'Sofra Başı',
    titleTr: 'Sofra Başı',
    year: 1979,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'other',
    painting: true,
    image: '/works/bm-01.jpg',
    thumbnail: '/works/bm-01-t.jpg',
  },
];
