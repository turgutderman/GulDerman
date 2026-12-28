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
  {
    id: 'pc-02',
    title: 'Untitled-Istanbul-Balıkçılar',
    titleTr: 'İsimsiz-İstanbul-Balıkçılar',
    year: 1982,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'other',
    painting: true,
    image: '/works/pc-02.jpg',
    thumbnail: '/works/pc-02-t.jpg',
  },
  // Preview only: title, year and owner are not yet given.
  {
    id: 'pc-03',
    title: 'Untitled-Istanbul-Golden Horn',
    titleTr: 'İsimsiz-İstanbul-Haliç',
    year: null,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'other',
    painting: true,
    image: '/works/pc-03.jpg',
    thumbnail: '/works/pc-03-t.jpg',
  },
  {
    id: 'pc-04',
    title: 'Untitled-Balıkçılar',
    titleTr: 'İsimsiz-Balıkçılar',
    year: 1982,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'other',
    painting: true,
    image: '/works/pc-04.jpg',
    thumbnail: '/works/pc-04-t.jpg',
  },
];

// Owner names, only where the family has said to show them.
export const HOLDERS: Record<string, { en: string; tr: string }> = {
  'pc-01': { en: 'Süha Keymen Collection', tr: 'Süha Keymen Koleksiyonu' },
  'pc-02': { en: 'Paşabahçe General Directorate Private Collection', tr: 'Paşabahçe Genel Müdürlüğü Özel Koleksiyon' },
  'pc-03': { en: 'Owner to be confirmed', tr: 'Koleksiyon teyit edilecek' },
  'pc-04': { en: 'İsmail Seven Collection', tr: 'İsmail Seven Koleksiyonu' },
};
