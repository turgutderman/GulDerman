// What we learn about a work later: dated entries with their source, and photos with credits.
// Photos are in public/details/. A work with no entry shows no Details block.
type Text = { tr: string; en: string };
export interface DetailPhoto { src: string; thumb: string; caption: Text; credit: string; date: string }
export interface Detail { date: string; source: string; note: Text; photos?: DetailPhoto[] }

export const DETAILS: Record<string, Detail[]> = {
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
      tr: 'Eserin arkasındaki el yazısı not: “Akrilik 1977, Sanatçı kol.” Eserin eski bir siyah-beyaz fotoğrafının arkasında: “Akrilik 1977, Sanatçının kol.”',
      en: 'The handwritten note on the back reads: “Akrilik 1977, Sanatçı kol.” (Acrylic 1977, Artist’s Collection). The back of an old black-and-white photograph of the work reads: “Akrilik 1977, Sanatçının kol.”',
    },
    photos: [{
      src: '/details/gd-n10-back.jpg',
      thumb: '/details/gd-n10-back-t.jpg',
      caption: { tr: 'Eserin arkasındaki not', en: 'Note on the back of the work' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }, {
      src: '/details/gd-n10-bw.jpg',
      thumb: '/details/gd-n10-bw-t.jpg',
      caption: { tr: 'Eserin eski siyah-beyaz fotoğrafı', en: 'Old black-and-white photograph of the work' },
      credit: 'Gül Derman Estate',
      date: '01/01/2027',
    }, {
      src: '/details/gd-n10-bw-back.jpg',
      thumb: '/details/gd-n10-bw-back-t.jpg',
      caption: { tr: 'Siyah-beyaz fotoğrafın arkası', en: 'Back of the black-and-white photograph' },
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
