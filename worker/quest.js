// Private family audio for the /quest2026/ page. The file is never in this repo or in ./dist.
//
// GET  /api/quest/song   {"ready": bool}: whether the storage and password below are set up.
// POST /api/quest/song   {"password": "..."}: the audio file, or 401.
//
// Setup: KV namespace bound as QUEST_MEDIA (wrangler.jsonc) holding the key "song", and the secret QUEST_PASS
// (Cloudflare dashboard, Worker > Settings > Variables and Secrets).

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

const tidy = (s) => String(s ?? '').trim().toLowerCase();  // phones like to capitalize the first letter

async function samePassword(given, want) {
  if (!given || !want) return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([given, want].map((s) => crypto.subtle.digest('SHA-256', enc.encode(s))));
  return crypto.subtle.timingSafeEqual(a, b);
}

export async function quest(request, env) {
  const ready = Boolean(env.QUEST_MEDIA && tidy(env.QUEST_PASS));
  if (request.method === 'GET') return json(200, { ready });
  if (request.method !== 'POST') return json(405, { ok: false, error: 'GET or POST only' });
  if (!ready) return json(503, { ok: false, error: 'not set up yet' });

  const raw = await request.text();
  if (raw.length > 1000) return json(413, { ok: false, error: 'too large' });
  let body;
  try { body = JSON.parse(raw); } catch { return json(400, { ok: false, error: 'bad json' }); }

  if (!(await samePassword(tidy(body?.password), tidy(env.QUEST_PASS)))) {
    await new Promise((r) => setTimeout(r, 1000));  // slows guessing
    return json(401, { ok: false, error: 'wrong password' });
  }
  const song = await env.QUEST_MEDIA.get('song', { type: 'stream', cacheTtl: 3600 });
  if (!song) return json(503, { ok: false, error: 'no song uploaded yet' });
  return new Response(song, {
    headers: { 'content-type': 'audio/mpeg', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' },
  });
}
