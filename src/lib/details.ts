// What we learn about a work later: dated entries with their source, and photos with credits.
// Photos are in public/details/. A work with no entry shows no Details block.
type Text = { tr: string; en: string };
export interface DetailPhoto { src: string; thumb: string; caption: Text; credit: string; date: string }
export interface Detail { date: string; source: string; note: Text; photos?: DetailPhoto[] }

export const DETAILS: Record<string, Detail[]> = {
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
