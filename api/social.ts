// Comments and hearts for one work. Storage: Upstash Redis (REST). Alerts: Resend.
// Both are switched on by environment variables; without storage the site shows neither.
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

const URL_ = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const ALERT_TO = 'info@derman.biz';
// The database may be shared with another site, so every key starts with gul-derman.
// Test comments never reach the live site.
const LIVE = process.env.VERCEL_ENV === 'production';
const SCOPE = `gul-derman:${LIVE ? 'live' : 'preview'}`;

interface Comment { id: string; name: string; message: string; at: string }

async function redis<T>(...command: (string | number)[]): Promise<T> {
  const res = await fetch(URL_!, { method: 'POST', headers: { authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(command) });
  if (!res.ok) throw new Error(`storage ${res.status}`);
  return (await res.json()).result as T;
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });
const page = (body: string, status = 200) => new Response(
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><body style="font:16px system-ui;padding:2rem;max-width:32rem">${body}`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
const escape = (s: string) => s.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const validWork = (w: unknown): w is string => typeof w === 'string' && /^[a-z0-9-]{1,80}$/.test(w);
const sign = (work: string, id: string) => createHmac('sha256', TOKEN!).update(`${work}/${id}`).digest('hex');
const ip = (req: Request) => req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? '';
// Only a keyed hash of the visitor is stored, never the address itself.
const who = (req: Request, extra = '') => createHmac('sha256', TOKEN!).update(ip(req) + extra).digest('hex').slice(0, 24);

async function overLimit(key: string, max: number, seconds: number) {
  const k = `${SCOPE}:r:${key}`;
  const n = await redis<number>('INCR', k);
  if (n === 1) await redis('EXPIRE', k, seconds);
  return n > max;
}

const comments = async (work: string) =>
  (await redis<string[]>('LRANGE', `${SCOPE}:c:${work}`, 0, 199)).map(s => JSON.parse(s) as Comment);

async function alert(req: Request, work: string, title: string, comment: Comment) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const origin = LIVE ? 'https://www.gulderman.org' : new URL(req.url, `https://${req.headers.get('host')}`).origin;
  const remove = `${origin}/api/social?work=${work}&delete=${comment.id}&token=${sign(work, comment.id)}`;
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: 'Gül Derman site <onboarding@resend.dev>',
      to: [ALERT_TO],
      subject: `New comment on “${title}”`,
      text: `Work: ${title}\n${origin}/works/${work}\n\nFrom: ${comment.name}\n\n${comment.message}\n\nDelete this comment:\n${remove}\n`,
    }),
  });
  if (!res.ok) console.error('alert email failed', res.status, await res.text());
}

export async function GET(req: Request) {
  const q = new URL(req.url, 'http://x').searchParams;
  const work = q.get('work');
  if (!URL_ || !TOKEN) return json({ enabled: false });
  if (!validWork(work)) return json({ error: 'work' }, 400);

  // The link in the alert email only asks; the button deletes, so mail scanners remove nothing.
  const id = q.get('delete');
  if (id) {
    const found = (await comments(work)).find(c => c.id === id);
    if (!found) return page('<p>This comment is already gone.</p>', 404);
    return page(`<p><b>${escape(found.name)}</b>:</p><p style="white-space:pre-wrap">${escape(found.message)}</p>
      <form method="post" action="/api/social?work=${work}&delete=${escape(id)}&token=${escape(q.get('token') ?? '')}"><button style="font:inherit;padding:.6rem 1rem">Delete this comment</button></form>`);
  }

  const key = `${SCOPE}:h:${work}`;
  return json({
    enabled: true,
    hearts: await redis<number>('SCARD', key),
    mine: !!(await redis<number>('SISMEMBER', key, who(req, req.headers.get('user-agent') ?? ''))),
    comments: await comments(work),
  });
}

export async function POST(req: Request) {
  const q = new URL(req.url, 'http://x').searchParams;
  if (!URL_ || !TOKEN) return json({ enabled: false }, 503);

  const id = q.get('delete');
  if (id) {
    const work = q.get('work');
    const token = Buffer.from(q.get('token') ?? '');
    if (!validWork(work)) return page('<p>Link not valid.</p>', 400);
    const good = Buffer.from(sign(work, id));
    if (token.length !== good.length || !timingSafeEqual(token, good)) return page('<p>Link not valid.</p>', 403);
    const found = (await comments(work)).find(c => c.id === id);
    if (found) await redis('LREM', `${SCOPE}:c:${work}`, 0, JSON.stringify(found));
    return page('<p>Deleted.</p>');
  }

  const body = await req.json().catch(() => null) as { work?: unknown; title?: unknown; name?: unknown; message?: unknown; website?: unknown; heart?: unknown } | null;
  if (!body || !validWork(body.work)) return json({ error: 'work' }, 400);
  const work = body.work;

  if (body.heart) {
    if (await overLimit(`h:${who(req)}`, 60, 3600)) return json({ error: 'slow' }, 429);
    const key = `${SCOPE}:h:${work}`;
    await redis('SADD', key, who(req, req.headers.get('user-agent') ?? ''));
    return json({ hearts: await redis<number>('SCARD', key), mine: true });
  }

  // "website" is a hidden field people never see; only bots fill it.
  if (body.website) return json({ ok: true });
  const name = String(body.name ?? '').replace(/\s+/g, ' ').trim();
  const message = String(body.message ?? '').replace(/\r\n/g, '\n').trim();
  if (!name || !message || name.length > 60 || message.length > 1000) return json({ error: 'length' }, 400);
  if (await overLimit(`c:${who(req)}`, 3, 600) || await overLimit('all', 60, 86400)) return json({ error: 'slow' }, 429);

  const comment: Comment = { id: randomUUID(), name, message, at: new Date().toISOString() };
  await redis('LPUSH', `${SCOPE}:c:${work}`, JSON.stringify(comment));
  const title = String(body.title ?? work).replace(/\s+/g, ' ').slice(0, 120);
  await alert(req, work, title, comment).catch(e => console.error('alert email failed', e));
  return json({ ok: true, comment });
}
