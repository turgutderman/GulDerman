import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { Heart } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Comment { id: string; name: string; message: string; at: string }

const TEXT = {
  en: { heading: 'Comments', name: 'Your name', message: 'Your comment', send: 'Post comment', sending: 'Posting…', note: 'Your name and comment are shown publicly.', empty: 'No comments yet.', slow: 'Too many comments just now. Please try again later.', failed: 'That did not work. Please try again.', heart: 'Like this work', hearted: 'You like this work' },
  tr: { heading: 'Yorumlar', name: 'Adınız', message: 'Yorumunuz', send: 'Yorumu gönder', sending: 'Gönderiliyor…', note: 'Adınız ve yorumunuz herkese açık görünür.', empty: 'Henüz yorum yok.', slow: 'Kısa sürede çok fazla yorum gönderildi. Lütfen sonra tekrar deneyin.', failed: 'Olmadı. Lütfen tekrar deneyin.', heart: 'Bu eseri beğen', hearted: 'Bu eseri beğendiniz' },
};

export default function Social({ work, title }: { work: string; title: string }) {
  const { lang } = useLanguage();
  const s = TEXT[lang];
  const [data, setData] = useState<{ hearts: number; mine: boolean; comments: Comment[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let live = true;
    fetch(`/api/social?work=${encodeURIComponent(work)}`)
      .then(r => r.json())
      .then(d => { if (live && d.enabled) setData(d); })
      .catch(() => {}); // no storage yet: show nothing
    return () => { live = false; };
  }, [work]);

  if (!data) return null;

  const post = (body: object) => fetch('/api/social', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ work, title, ...body }) });

  const heart = async () => {
    const r = await post({ heart: true }).catch(() => null);
    if (r?.ok) { const d = await r.json(); setData(old => old && { ...old, ...d }); }
  };

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true); setError('');
    const r = await post(Object.fromEntries(new FormData(form))).catch(() => null);
    setBusy(false);
    if (!r?.ok) return setError(r?.status === 429 ? s.slow : s.failed);
    const d = await r.json();
    form.reset();
    if (d.comment) setData(old => old && { ...old, comments: [d.comment, ...old.comments] });
  };

  return (
    <section className="social mt-12 max-w-2xl">
      <button type="button" className="heart" onClick={heart} disabled={data.mine} aria-label={data.mine ? s.hearted : s.heart} aria-pressed={data.mine}>
        <Heart size={20} fill={data.mine ? 'currentColor' : 'none'} /> <span>{data.hearts}</span>
      </button>

      <h2 className="text-2xl font-medium mt-8 mb-4">{s.heading}</h2>
      {data.comments.length === 0 && <p className="text-sm text-[var(--color-warm-gray)] mb-4">{s.empty}</p>}
      <ul className="mb-6">
        {data.comments.map(c => (
          <li key={c.id} className="border-t border-[var(--color-light-gray)] py-3">
            <small>{c.name} · {new Date(c.at).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB')}</small>
            <p className="whitespace-pre-wrap break-words">{c.message}</p>
          </li>
        ))}
      </ul>

      <form onSubmit={send}>
        <label>{s.name}<input name="name" required maxLength={60} autoComplete="name" /></label>
        <label>{s.message}<textarea name="message" required maxLength={1000} rows={4} /></label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
        <p className="text-sm text-[var(--color-warm-gray)] mb-3">{s.note}</p>
        {error && <p role="alert" className="text-sm mb-3">{error}</p>}
        <button type="submit" className="cat-tab" disabled={busy} style={{ '--tab': 'var(--color-water)' } as CSSProperties}>{busy ? s.sending : s.send}</button>
      </form>
    </section>
  );
}
