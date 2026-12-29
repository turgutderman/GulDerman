import { useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { DETAILS, type DetailPhoto } from '../lib/details';

export default function Details({ id }: { id: string }) {
  const { lang } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState<DetailPhoto | null>(null);
  const entries = DETAILS[id];
  if (!entries) return null;
  const caption = (p: DetailPhoto) => `${p.caption[lang]}. ${lang === 'tr' ? 'Fotoğraf' : 'Photo'}: ${p.credit}, ${p.date}`;

  return (
    <section className="mt-10 border-t border-[var(--color-light-gray)] pt-5">
      <h2 className="text-2xl font-medium mb-4">{lang === 'tr' ? 'Detay' : 'Details'}</h2>
      {entries.map((entry) => (
        <div key={entry.source + entry.date} className="mb-6 max-w-xl">
          <p className="eyebrow">{entry.source} · {entry.date}</p>
          <p className="mb-3">{entry.note[lang]}</p>
          <div className="flex flex-wrap gap-4">
            {entry.photos?.map((p) => (
              <figure key={p.src} className="w-40">
                <button onClick={() => { setPhoto(p); dialog.current?.showModal(); }}>
                  <img src={p.thumb} alt={p.caption[lang]} loading="lazy" />
                </button>
                <figcaption className="text-xs text-[var(--color-warm-gray)] mt-1">{caption(p)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      ))}
      <dialog ref={dialog} className="detail-dialog" onClick={() => dialog.current?.close()}>
        {photo && <><img src={photo.src} alt={photo.caption[lang]} /><p className="text-sm mt-2">{caption(photo)}</p></>}
        <button className="text-link">{lang === 'tr' ? 'Kapat' : 'Close'}</button>
      </dialog>
    </section>
  );
}
