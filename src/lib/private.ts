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
  // Also listed with the early works.
  {
    id: 'gd-n03',
    title: 'Untitled-Balıkçılar',
    titleTr: 'İsimsiz-Balıkçılar',
    year: 1970,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'early',
    painting: true,
    image: '/works/gd-n03.jpg',
    thumbnail: '/works/gd-n03-t.jpg',
  },
  {
    id: 'gd-n06',
    title: 'Untitled-Harvest Time',
    titleTr: 'İsimsiz-Hasat Zamanı',
    year: 1975,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'early',
    painting: true,
    image: '/works/gd-n06.jpg',
    thumbnail: '/works/gd-n06-t.jpg',
  },
  {
    id: 'gd-n08',
    title: 'Untitled-Balıkçılar',
    titleTr: 'İsimsiz-Balıkçılar',
    year: 1977,
    circa: false,
    technique: 'Oil',
    techniqueTr: 'Yağlıboya',
    edition: null,
    size: null,
    category: 'early',
    painting: true,
    image: '/works/gd-n08.jpg',
    thumbnail: '/works/gd-n08-t.jpg',
  },
  {
    id: 'gd-n11',
    title: 'Untitled-Istanbul / Barge / Seagulls',
    titleTr: 'İsimsiz-İstanbul / Mavna / Martılar',
    year: 1979,
    circa: false,
    technique: 'Acrylic (?)',
    techniqueTr: 'Akrilik (?)',
    edition: null,
    size: null,
    category: 'early',
    painting: true,
    image: '/works/gd-n11.jpg',
    thumbnail: '/works/gd-n11-t.jpg',
  },
  {
    id: 'gd-n15',
    title: 'Untitled-Istanbul',
    titleTr: 'İsimsiz-İstanbul',
    year: 1981,
    circa: false,
    technique: 'Acrylic',
    techniqueTr: 'Akrilik',
    edition: null,
    size: null,
    category: 'istanbul',
    painting: true,
    image: '/works/gd-n15.jpg',
    thumbnail: '/works/gd-n15-t.jpg',
  },
];

// Works we only have a black-and-white photograph of: the page says so.
export const PHOTO_NOTES: Record<string, { en: string; tr: string }> = {
  'gd-n11': { en: 'Black-and-white photo; the original work is in colour.', tr: 'Siyah-beyaz fotoğraf; özgün eser renklidir.' },
  'gd-n12': { en: 'Only a black-and-white photo of this version is known.', tr: 'Bu versiyonun yalnızca siyah-beyaz fotoğrafı biliniyor.' },
};

// Two versions of the same subject: each page links to the other.
export const OTHER_VERSION: Record<string, string> = { 'gd-n10': 'gd-n12', 'gd-n12': 'gd-n10' };

// Works whose owner is not known: the page says so.
export const OWNER_UNKNOWN = ['gd-n07', 'gd-n09', 'gd-n13', 'gd-n14'];

// Prizes won by a particular work. A work added here gets the ribbon and joins Awarded Works.
export const AWARDS: Record<string, { en: string; tr: string }> = {
  'gd-n08': { en: '1977 Talens Talent Award, Belgium', tr: '1977 Belçika Talens Yetenek Ödülü' },
};

// Owner names, only where the family has said to show them.
export const HOLDERS: Record<string, { en: string; tr: string }> = {
  'gd-n15': { en: 'Private Collection (sold in Ankara, buyer unknown)', tr: 'Özel Koleksiyon (Ankara’da satıldı, alıcı belirsiz)' },
  'gd-1140': { en: 'Artİstanbul Feshane, IBB Collection (Istanbul Metropolitan Municipality)', tr: 'Artİstanbul Feshane İBB Koleksiyonu (İBB İstanbul Büyükşehir Belediyesi)' },
  'pc-01': { en: 'Süha Keymen Collection', tr: 'Süha Keymen Koleksiyonu' },
  'pc-02': { en: 'Paşabahçe General Directorate Private Collection', tr: 'Paşabahçe Genel Müdürlüğü Özel Koleksiyon' },
  'pc-04': { en: 'İsmail Seven Collection', tr: 'İsmail Seven Koleksiyonu' },
  'gd-n11': { en: 'Ali İzzet Eken Private Collection', tr: 'Ali İzzet Eken Özel Koleksiyonu' },
  'gd-n12': { en: 'Artist’s Collection', tr: 'Sanatçı Koleksiyonu' },
  'gd-n10': { en: 'Artist’s Collection', tr: 'Sanatçı Koleksiyonu' },
  'gd-n08': { en: 'Gönül Cerrahoğlu Private Collection', tr: 'Gönül Cerrahoğlu Özel Koleksiyonu' },
  'gd-n06': { en: 'Ayşe Irmak Collection', tr: 'Ayşe Irmak Koleksiyonu' },
  'gd-n03': { en: 'Anadolu University Collection, Eskişehir', tr: 'Eskişehir Anadolu Üniversitesi Koleksiyonu' },
};
