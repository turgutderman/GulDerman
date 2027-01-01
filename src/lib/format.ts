import type { Artwork } from './artworks';
import type { Language } from '../i18n/translations';

export function workTitle(a: Pick<Artwork, 'title' | 'titleTr'>, lang: Language) {
  return lang === 'tr' && a.titleTr ? a.titleTr : a.title;
}

export function workYear(a: Artwork, lang: Language) {
  if (a.year === null) return '';
  if (a.yearTo) return `${lang === 'tr' ? 'yaklaşık' : 'c.'} ${a.year}–${a.yearTo}`;
  return a.circa ? `${lang === 'tr' ? 'y.' : 'c.'} ${a.year}` : String(a.year);
}

export function workTechnique(a: Artwork, lang: Language) {
  return (lang === 'tr' ? a.techniqueTr : a.technique) ?? '';
}

export function workLine(a: Artwork, lang: Language) {
  return [workYear(a, lang), workTechnique(a, lang)].filter(Boolean).join(' · ');
}
