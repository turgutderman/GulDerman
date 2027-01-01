import type { Artwork } from '../lib/artworks';
import { AWARDS } from '../lib/private';
import Ribbon from './Ribbon';
import { DIMS } from '../lib/dims';
import { workTitle, workLine } from '../lib/format';
import { Link, pathFor } from '../lib/router';
import { useLanguage } from '../i18n/LanguageContext';

export default function WorkCard({ artwork, search = '', label }: { artwork: Artwork; search?: string; label?: string }) {
  const { lang } = useLanguage();
  const [width, height] = DIMS[artwork.thumbnail] ?? [4, 5];
  return (
    <Link to={pathFor({ page: 'work', id: artwork.id }, lang) + search} className="work-card">
      <figure>
        <span className="relative block">
          <img src={artwork.thumbnail} alt={workTitle(artwork, lang)} width={width} height={height} loading="lazy" />
          {AWARDS[artwork.id] && <Ribbon onPicture label={AWARDS[artwork.id][lang]} />}
        </span>
        <figcaption>
          {label && <span className="era-label">{label}</span>}
          {workTitle(artwork, lang)}
          <small>{workLine(artwork, lang)}</small>
        </figcaption>
      </figure>
    </Link>
  );
}
