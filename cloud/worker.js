// Ho Ho Huh? on Cloudflare. Each TV gets a room: one Durable Object that runs the same game.js as the Mac does.
import { DurableObject } from 'cloudflare:workers';
import newGame from '../game.js';

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
const DAY = 864e5;

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.boot = crypto.randomUUID(); // tells screens which copy of the room they are on
    ctx.blockConcurrencyWhile(async () => {
      this.key = await ctx.storage.get('key'); this.url = await ctx.storage.get('url');
      this.game = newGame({ base: () => this.url, save: o => { this.ctx.storage.put('game', o); } });
      this.game.restore(await ctx.storage.get('game'));
    });
  }
  // A room, with the names and answers in it, is wiped a day after the last screen left
  async alarm() { if (!this.game.idle()) return this.ctx.storage.setAlarm(Date.now() + DAY); await this.ctx.storage.deleteAll(); this.ctx.abort('room closed'); }
  async fetch(req) {
    const u = new URL(req.url), k = u.searchParams.get('k'), tv = !!k && k === this.key;
    if (u.pathname === '/claim') {
      if (this.key && !tv) return json({ error: 'taken' });
      if (!this.key) { this.key = k; this.url = `${u.origin}/?r=${u.searchParams.get('r')}`; await this.ctx.storage.put({ key: k, url: this.url }); }
      await this.ctx.storage.setAlarm(Date.now() + DAY); return json({ ok: 1 });
    }
    if (u.pathname === '/check') return json({ tv });
    if (u.pathname === '/boot') return new Response(this.boot, { headers: { 'Cache-Control': 'no-store' } });
    if (!this.key) return u.pathname === '/do' ? json({ error: 'No game with that code. Check the TV.' }) : new Response(null, { status: 204 });
    if (u.pathname === '/do') {
      const t = await req.text(); if (t.length > 4000) return json({ error: 'too long' });
      try { const b = JSON.parse(t) || {}; b.tv = b.tv === true && tv; return json(this.game.act(b)); } catch (e) { if (!(e instanceof SyntaxError)) console.error(e); return json({ error: 'bad request' }); }
    }
    if (u.pathname === '/events') {
      const enc = new TextEncoder(); let ctl, leave = null, beat;
      const stop = () => { clearInterval(beat); if (leave) leave(); leave = null; };
      const body = new ReadableStream({ start: c => { ctl = c; }, cancel: stop });
      const conn = { write: t => { try { ctl.enqueue(enc.encode(t)); } catch (e) { stop(); } }, end: () => { try { ctl.close(); } catch (e) {} stop(); } };
      leave = this.game.join(conn, { id: u.searchParams.get('id'), tv: tv && u.searchParams.get('tv') });
      if (!leave) return new Response(null, { status: 204 }); // stops EventSource retrying
      conn.write(`event: boot\ndata: ${this.boot}\n\n`);
      beat = setInterval(() => conn.write(':\n\n'), 10000); req.signal.addEventListener('abort', stop);
      return new Response(body, { headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' } });
    }
    return new Response(null, { status: 404 });
  }
}

// The host's voice, one sentence at a time. Sentences are kept, so most of the script is only ever spoken once.
// LIMIT keeps a day's new sentences inside Workers AI's free allowance (about 7,300 characters for this voice).
const MODEL = '@cf/deepgram/aura-1', SPEAKER = 'asteria', LIMIT = 7000;
export class Voice extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env); this.busy = new Map();
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS said (t TEXT PRIMARY KEY, mp3 BLOB, used INTEGER)');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS spent (day TEXT PRIMARY KEY, n INTEGER)');
  }
  async alarm() { this.ctx.storage.sql.exec('DELETE FROM said WHERE used < ?', Date.now() - 14 * DAY); await this.ctx.storage.setAlarm(Date.now() + DAY); }
  async say(t) {
    const sql = this.ctx.storage.sql, key = SPEAKER + ':' + t, hit = sql.exec('SELECT mp3 FROM said WHERE t = ?', key).toArray()[0];
    if (hit) { sql.exec('UPDATE said SET used = ? WHERE t = ?', Date.now(), key); return hit.mp3; }
    if (this.busy.has(key)) return this.busy.get(key);
    const day = new Date().toISOString().slice(0, 10), n = (sql.exec('SELECT n FROM spent WHERE day = ?', day).toArray()[0] || { n: 0 }).n;
    if (n + t.length > LIMIT) return null;
    sql.exec('INSERT INTO spent VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET n = n + excluded.n', day, t.length);
    const job = (async () => {
      try {
        const r = await this.env.AI.run(MODEL, { text: t, speaker: SPEAKER, encoding: 'mp3' }, { returnRawResponse: true });
        if (!r.ok) { console.error('voice', r.status, (await r.text()).slice(0, 200)); return null; }
        const mp3 = await r.arrayBuffer(); sql.exec('INSERT OR REPLACE INTO said VALUES (?, ?, ?)', key, mp3, Date.now());
        if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + DAY);
        return mp3;
      } catch (e) { console.error('voice', e.message); return null; }
    })();
    this.busy.set(key, job); try { return await job; } finally { this.busy.delete(key); }
  }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url), r = (u.searchParams.get('r') || '').toUpperCase(), k = u.searchParams.get('k') || '';
    if (u.pathname === '/ping') return new Response('ho ho huh', { headers: { 'Access-Control-Allow-Origin': '*' } });
    if (['/claim', '/do', '/events', '/boot', '/say'].includes(u.pathname)) {
      if (!/^[A-Z]{5}$/.test(r) || k.length > 64) return u.pathname === '/events' ? new Response(null, { status: 204 }) : json({ error: 'No game with that code. Check the TV.' });
      if (u.pathname === '/claim' && (req.method !== 'POST' || k.length < 16)) return json({ error: 'bad request' }, 400);
      u.searchParams.set('r', r); const room = env.ROOM.get(env.ROOM.idFromName(r));
      if (u.pathname !== '/say') return room.fetch(new Request(u, req));
      const c = new URL(u); c.pathname = '/check'; if (!(await (await room.fetch(c)).json()).tv) return new Response(null, { status: 403 }); // only a TV with a room may talk
      const t = (u.searchParams.get('t') || '').replace(/[\u0000-\u001f\u007f]|\[\[|\]\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 900);
      const voice = env.VOICE.get(env.VOICE.idFromName('voice'));
      const parts = (await Promise.all((t.match(/[^.!?]+[.!?]*["”’']?/g) || []).map(x => x.trim()).filter(x => /\w/.test(x)).map(x => voice.say(x)))).filter(Boolean);
      return parts.length ? new Response(await new Blob(parts).arrayBuffer(), { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=3600' } }) : new Response(null, { status: 404 });
    }
    if (u.pathname === '/') { u.pathname = '/phone'; return env.ASSETS.fetch(new Request(u, req)); }
    return env.ASSETS.fetch(req);
  }
};
