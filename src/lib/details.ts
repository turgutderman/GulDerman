// What we learn about a work later: dated entries with their source, and photos with credits.
// Photos are in public/details/. A work with no entry shows no Details block.
type Text = { tr: string; en: string };
export interface DetailPhoto { src: string; thumb: string; caption: Text; credit: string; date: string }
export interface Detail { date: string; source: string; note: Text; photos?: DetailPhoto[] }

export const DETAILS: Record<string, Detail[]> = {
  'gd-n15': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Fotoğrafın arkasındaki el yazısı not: “1981 Acrylik, Ankara’da satıldı.” Baskı damgasında Ağustos 1981 yazıyor. Eski baskıda renkler kaymış olabilir.',
      en: 'The handwritten note on the back of the photograph reads: “1981 Acrylik, Ankara’da satıldı” (1981 acrylic, sold in Ankara). The print is stamped August 1981. Its colours may have shifted with age.',
    },
    photos: [{
      src: '/details/gd-n15-back.jpg',
      thumb: '/details/gd-n15-back-t.jpg',
      caption: { tr: 'Fotoğrafın arkasındaki not', en: 'Note on the back of the photograph' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n13': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Eser, basılı bir kartpostaldan. Kartpostalın yazısı: “GÜL DERMAN · Salzburg, 1980, duralit-yağlıboya, 40x60”.',
      en: 'Reproduced from a printed postcard. Its caption reads: “GÜL DERMAN · Salzburg, 1980, duralit-yağlıboya, 40x60” (oil on hardboard).',
    },
    photos: [{
      src: '/details/gd-n13-postcard.jpg',
      thumb: '/details/gd-n13-postcard-t.jpg',
      caption: { tr: 'Kartpostal', en: 'The postcard' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n14': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Eser, basılı bir kartpostaldan. Kartpostalın yazısı: “GÜL DERMAN · Martılar, 1980, tual-yağlıboya, 40x60”.',
      en: 'Reproduced from a printed postcard. Its caption reads: “GÜL DERMAN · Martılar, 1980, tual-yağlıboya, 40x60” (oil on canvas).',
    },
    photos: [{
      src: '/details/gd-n14-postcard.jpg',
      thumb: '/details/gd-n14-postcard-t.jpg',
      caption: { tr: 'Kartpostal', en: 'The postcard' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n11': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Siyah-beyaz fotoğrafın arkasındaki el yazısı not: “Akrilik - 1979, Ali İzzet kol.”',
      en: 'The handwritten note on the back of the black-and-white photograph reads: “Akrilik - 1979, Ali İzzet kol.”',
    },
    photos: [{
      src: '/details/gd-n11-back.jpg',
      thumb: '/details/gd-n11-back-t.jpg',
      caption: { tr: 'Fotoğrafın arkasındaki not', en: 'Note on the back of the photograph' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n10': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Eserin arkasındaki el yazısı not: “Akrilik 1977, Sanatçı kol.”',
      en: 'The handwritten note on the back reads: “Akrilik 1977, Sanatçı kol.” (Acrylic 1977, Artist’s Collection).',
    },
    photos: [{
      src: '/details/gd-n10-back.jpg',
      thumb: '/details/gd-n10-back-t.jpg',
      caption: { tr: 'Eserin arkasındaki not', en: 'Note on the back of the work' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n12': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: 'Siyah-beyaz fotoğrafın arkasındaki el yazısı not: “Akrilik 1977, Sanatçının kol.”',
      en: 'The handwritten note on the back of the black-and-white photograph reads: “Akrilik 1977, Sanatçının kol.” (Acrylic 1977, Artist’s Collection).',
    },
    photos: [{
      src: '/details/gd-n12-back.jpg',
      thumb: '/details/gd-n12-back-t.jpg',
      caption: { tr: 'Fotoğrafın arkasındaki not', en: 'Note on the back of the photograph' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-n08': [{
    date: '01/01/2027',
    source: 'Gül Derman Estate',
    note: {
      tr: '1977 Belçika Talens Yetenek Ödülü. Eserin arkasındaki el yazısı not: “Belçika Talens 1977 Yetenek Ödülü, yağlı boya 1977, Gönül Cerrahoğlu kol.”',
      en: 'Talens Talent Award, Belgium, 1977. The handwritten note on the back reads: “Belçika Talens 1977 Yetenek Ödülü, yağlı boya 1977, Gönül Cerrahoğlu kol.”',
    },
    photos: [{
      src: '/details/gd-n08-back.jpg',
      thumb: '/details/gd-n08-back-t.jpg',
      caption: { tr: 'Eserin arkasındaki not', en: 'Note on the back of the work' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }],
  }],
  'gd-1140': [{
    date: '29/12/2026',
    source: 'Berna Kahraman',
    note: {
      tr: 'Artİstanbul Feshane’de sergileniyor. İBB (İstanbul Büyükşehir Belediyesi) Koleksiyonu.',
      en: 'On view at Artİstanbul Feshane. IBB (Istanbul Metropolitan Municipality) Collection.',
    },
    photos: [{
      src: '/details/gd-1140-feshane-2026.jpg',
      thumb: '/details/gd-1140-feshane-2026-t.jpg',
      caption: { tr: 'Artİstanbul Feshane’deki sergiden', en: 'At the Artİstanbul Feshane exhibition' },
      credit: 'Berna Kahraman',
      date: '29/12/2026',
    }],
  }],
};
