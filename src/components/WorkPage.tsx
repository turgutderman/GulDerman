import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES, type Artwork } from '../lib/artworks';
import { IMOGA_ARTWORKS, PRIVATE_LIST, PUBLIC_ARTWORKS, categoryFrom, query, searchWorks, worksIn } from '../lib/catalogue';
import { workTitle, workYear, workTechnique } from '../lib/format';
import { Link, navigate, pathFor } from '../lib/router';
import { AWARDS, HOLDERS, OTHER_VERSION, OWNER_UNKNOWN, PHOTO_NOTES } from '../lib/private';
import { sizeText } from '../lib/sizes';
import Details from './Details';
import Social from './Social';
import Ribbon from './Ribbon';
import { BAYREUTH_ARTWORKS } from '../lib/museum';
import Lightbox from './Lightbox';

export default function WorkPage({ artwork, search }: { artwork: Artwork; search: string }) {
  const { lang, t } = useLanguage();
  const [zoom, setZoom] = useState(false);

  // Previous / next follow the list the visitor came from.
  const isImoga = IMOGA_ARTWORKS.some(a => a.id === artwork.id);
  const isHeld = PRIVATE_LIST.some(a => a.id === artwork.id);
  const isBayreuth = BAYREUTH_ARTWORKS.some(a => a.id === artwork.id);
  // A work opened from Private Collections, or listed nowhere else, keeps that list.
  const listed = worksIn(categoryFrom(search)).some(a => a.id === artwork.id);
  const from = new URLSearchParams(search).get('from');
  const fromPublic = PUBLIC_ARTWORKS.some(a => a.id === artwork.id) && (from === 'public' || (isBayreuth && !listed));
  const fromPrivate = !fromPublic && isHeld && (from === 'private' || !listed);
  const apart = fromPrivate || fromPublic;
  // A work opened from search results keeps those results.
  const term = new URLSearchParams(search).get('q') ?? '';
  const found = apart || !term ? [] : searchWorks(term);
  const fromSearch = found.some(a => a.id === artwork.id);
  let category = categoryFrom(search);
  if (!apart && !worksIn(category).some(a => a.id === artwork.id)) category = 'all';
  const list = fromPrivate ? PRIVATE_LIST : fromPublic ? PUBLIC_ARTWORKS : fromSearch ? found : worksIn(category);
  const index = list.findIndex(a => a.id === artwork.id);
  const q = fromPrivate ? '?from=private' : fromPublic ? '?from=public' : fromSearch ? `?q=${encodeURIComponent(term)}` : query(category);
  const to = (a: Artwork) => pathFor({ page: 'work', id: a.id }, lang) + q;
  const prev = list[index - 1];
  const next = list[index + 1];
  const prevUrl = prev && to(prev);
  const nextUrl = next && to(next);
  // A work opened by its own address goes back to the overview.
  const back = pathFor({ page: fromPrivate ? 'private' : fromPublic ? 'public' : 'works' }, lang) + (apart || !(fromSearch || new URLSearchParams(search).has('k')) ? '' : q);

  useEffect(() => {
    if (zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      // Arrow keys in the comment form move the cursor, not the page.
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' && prevUrl) navigate(prevUrl, { replace: true });
      if (e.key === 'ArrowRight' && nextUrl) navigate(nextUrl, { replace: true });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoom, prevUrl, nextUrl]);

  const cat = CATEGORIES.find(c => c.id === artwork.category);
  const eyebrow = fromPrivate ? t.collections.heading : isBayreuth ? t.gallery.bayreuthName : cat && (lang === 'tr' ? cat.labelTr : cat.label);
  const size = sizeText(artwork.id, lang);
  const facts = [
    workYear(artwork, lang),
    workTechnique(artwork, lang),
    artwork.edition && `${t.gallery.edition}: ${artwork.edition}`,
    size && `${t.gallery.size}: ${size}`,
    (isHeld || HOLDERS[artwork.id]) && (isImoga ? (lang === 'tr' ? 'İMOGA Koleksiyonu' : 'IMOGA Collection') : HOLDERS[artwork.id]?.[lang] ?? t.collections.holder),
    OWNER_UNKNOWN.includes(artwork.id) && (lang === 'tr' ? 'Koleksiyon: bilinmiyor' : 'Collection: unknown'),
    isBayreuth && `${t.gallery.collectionOf}: ${t.gallery.bayreuthName}`,
  ].filter(Boolean) as string[];
  // Serigraphs are numbered editions: say so, so the number shown is not read as the only copy.
  const numbered = artwork.edition?.match(/^(\d+)\s*\/\s*(\d+)/);
  const editionNote = artwork.technique !== 'Screenprint' || !(numbered || isImoga) ? null
    : numbered
      ? lang === 'tr'
        ? `Gül Derman’ın serigrafileri numaralı baskılardır. Bu eser ${numbered[2]} kopya basılmıştır ve kopyalar farklı ellerdedir; her biri kendi numarasını taşır. Burada görülen ${numbered[1]}/${numbered[2]} numaralı kopyadır.`
        : `Gül Derman’s serigraphs are numbered editions. This one was printed in ${numbered[2]} copies, now in different hands, each with its own number. The copy pictured here is ${numbered[1]}/${numbered[2]}.`
      : lang === 'tr'
        ? 'Gül Derman’ın serigrafileri numaralı baskılardır: aynı eserin başka kopyaları farklı koleksiyonlarda olabilir, her biri kendi numarasıyla.'
        : 'Gül Derman’s serigraphs are numbered editions: other copies of this print may be in other collections, each with its own number.';
  const otherTitle = lang === 'tr' ? artwork.title : artwork.titleTr;
  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <article className="pt-24 md:pt-32 pb-16 bg-[var(--color-ivory)] min-h-screen">
      <div className="container">
        <Link to={fromPrivate && isImoga ? `${back}#imoga` : back} className="text-link">← {fromPrivate ? t.collections.heading : fromPublic ? (lang === 'tr' ? 'Kamu Koleksiyonları' : 'Public Collections') : t.work.back}</Link>

        <div className="grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-8 md:gap-14 items-center mt-6">
          <button className="work-stage" onClick={() => setZoom(true)} aria-label={t.gallery.viewLarger}>
            <span className="relative">
              <img src={artwork.image} alt={workTitle(artwork, lang)} />
              {AWARDS[artwork.id] && <Ribbon onPicture />}
            </span>
          </button>

          <div>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="work-title">{workTitle(artwork, lang)}</h1>
            {artwork.title !== artwork.titleTr && (
              <p className="italic text-[var(--color-warm-gray)] mb-4" lang={lang === 'tr' ? 'en' : 'tr'}>{otherTitle}</p>
            )}
            {AWARDS[artwork.id] && <p className="award-line"><Ribbon /> {AWARDS[artwork.id][lang]}</p>}
            {PHOTO_NOTES[artwork.id] && <p className="text-sm italic mb-3">{PHOTO_NOTES[artwork.id][lang]}</p>}
            {OTHER_VERSION[artwork.id] && <p className="mb-3"><Link to={pathFor({ page: 'work', id: OTHER_VERSION[artwork.id] }, lang)} className="text-link">{lang === 'tr' ? 'Bu eserin bir başka versiyonu' : 'Another version of this work'} →</Link></p>}
            {facts.length > 0 && (
              <ul className="work-facts">
                {facts.map(f => <li key={f}>{f}</li>)}
              </ul>
            )}
            {editionNote && <p className="text-sm text-[var(--color-warm-gray)] mb-4">{editionNote}</p>}
            {isImoga && <p className="text-sm text-[var(--color-warm-gray)] mb-4">{t.gallery.imogaNote}</p>}
            <a className="text-link" href="mailto:info@derman.biz">{t.work.ask} →</a>
          </div>
        </div>

        <Details id={artwork.id} />

        <Social key={artwork.id} work={artwork.id} title={workTitle(artwork, lang)} />

        <nav className="flex items-center justify-between gap-4 mt-10 border-t border-[var(--color-light-gray)] pt-5">
          {prev ? <Link to={to(prev)} className="text-link" rel="prev">← {t.lightbox.previous}</Link> : <span />}
          <span className="text-sm text-[var(--color-warm-gray)]" style={{ fontFamily: 'var(--font-ui)' }}>
            <strong className="text-[var(--color-gold)] font-medium">{pad(index + 1)}</strong> / {list.length}
          </span>
          {next ? <Link to={to(next)} className="text-link" rel="next">{t.lightbox.next} →</Link> : <span />}
        </nav>
      </div>

      {zoom && (
        <Lightbox
          artworks={list}
          currentIndex={index}
          onClose={() => setZoom(false)}
          onNavigate={(i) => navigate(to(list[i]), { replace: true, keepScroll: true })}
        />
      )}
    </article>
  );
}
