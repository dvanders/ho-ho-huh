// Ho Ho Huh? game server. No dependencies: node server.js
const { execFile } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
const C = require('./content.js');
const PORT = +process.env.PORT || 8412, TTS = +process.env.TTS_PORT || PORT + 1, FAST = +process.env.FAST || 1; // FAST divides timers, for tests
const MAX = 8, MODES = ['full', 'hear', 'say', 'flat', 'fix', 'ask', 'when'];
const WHEN = ['Say it right now', 'Take ten minutes first', 'Wait for a calm day'];
const lanIP = () => {
  const all = Object.entries(os.networkInterfaces()).flatMap(([n, a]) => a.filter(x => x.family === 'IPv4' && !x.internal).map(x => ({ n, ip: x.address })));
  return (all.find(x => x.n === 'en0') || all.find(x => /^(en|eth|wl)/.test(x.n)) || all[0] || { ip: '127.0.0.1' }).ip;
};
const base = () => process.env.GAME_URL || `http://${lanIP()}:${PORT}`;
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.floor(Math.random() * i--); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const decks = {};
const draw = k => { if (!decks[k] || !decks[k].length) decks[k] = shuffle(C[k]); return decks[k].pop(); };

const players = new Map(); // secret id -> player
const tvs = new Set();
const SAVE = path.join(os.tmpdir(), 'hohohuh-players-' + PORT + '.json');
const save = () => fs.writeFile(SAVE, JSON.stringify(list().map(p => ({ id: p.id, pid: p.pid, name: p.name, av: p.av }))), () => {});
let nextPid = 1, choice = 'full', hostPid = null, timer = null, G = { phase: 'lobby' };

const list = () => [...players.values()];
const on = p => p.conns.size > 0;
const live = () => list().filter(on);
const byPid = pid => list().find(p => p.pid === pid);
const isHost = p => p && p.pid === hostPid;
const fixy = () => G.mode === 'fix' || G.mode === 'ask'; // rounds where everyone writes, then votes
function checkHost() { const h = byPid(hostPid); if (!h || !on(h)) { const n = live()[0]; if (n) hostPid = n.pid; } }

function setTimer(sec, fn) {
  clearTimeout(timer); G.deadline = null;
  if (sec) { const ms = sec * 1000 / FAST; G.deadline = Date.now() + ms; timer = setTimeout(() => { fn(); push(); }, ms); }
}
function start() {
  if (live().length < 2) return;
  const n = Math.max(4, live().length), k = Math.max(2, Math.min(4, live().length));
  let plan;
  if (choice === 'full') { plan = ['hear', 'hear']; for (let i = 0; i < k; i++) plan.push(i % 2 ? 'flat' : 'say'); plan.push('ask', 'when', 'fix', 'phrase'); }
  else if (choice === 'ask') plan = ['ask', 'ask', 'ask', 'phrase'];
  else plan = Array(choice === 'say' || choice === 'flat' ? n : choice === 'fix' ? 3 : choice === 'when' ? 4 : 5).fill(choice);
  for (const p of list()) { p.score = 0; p.log = []; }
  G = { plan, ri: -1, seen: {}, in: new Set(live().map(p => p.pid)), turns: shuffle(live().map(p => p.pid)), stat: { say: [0, 0], flat: [0, 0], hear: [0, 0], sure: 0 } };
  nextRound();
}
function nextRound() {
  if (G.ri + 1 >= G.plan.length) { G.phase = 'end'; return setTimer(0); }
  const prev = G.q, was = G.actor;
  G.ri++; const mode = G.mode = G.plan[G.ri]; G.ans = new Map(); G.res = null; G.actor = null; G.entries = null;
  if (mode === 'later') { // same machinery as the rewriting round, without the elf
    G.mode = 'fix'; G.q = { later: true, who: was, text: prev.text, mean: prev.scenes[prev.m], talk: null, good: C.later[prev.text] };
    G.phase = 'write'; return setTimer(0);
  }
  const x = mode === 'phrase' ? null : draw(mode === 'flat' ? 'say' : mode);
  if (mode === 'hear') G.q = { from: x[0], sent: x[1], text: x[2], raw: x[3], ord: shuffle([0, 1, 2, 3]), good: x[4] };
  else if (mode === 'fix') G.q = { text: x[0], mean: x[1], talk: x[2], good: x[3], scene: x[4] };
  else if (mode === 'when') G.q = { text: x[0], raw: WHEN, ord: [0, 1, 2], good: x[1] };
  else if (mode === 'ask') G.q = { ask: true, from: x[0], text: x[1], mean: x[2], talk: null, good: x[3], scene: x[4] };
  else if (mode === 'phrase') G.q = { text: '', raw: C.phrases, ord: shuffle(C.phrases.map((_, i) => i)) };
  else {
    G.q = { text: x[0], raw: x[1], scenes: x[2], ord: shuffle([0, 1, 2]), m: Math.floor(Math.random() * 3) };
    for (let i = 0; i < 2 && !G.actor; i++) {
      const k = G.turns.findIndex(pid => byPid(pid) && on(byPid(pid)));
      if (k < 0) G.turns = shuffle(live().map(p => p.pid)); else G.actor = G.turns.splice(k, 1)[0];
    }
    if (!G.actor) G.actor = (live()[0] || list()[0] || {}).pid || null;
  }
  if (!G.seen[mode]) { G.seen[mode] = 1; G.phase = 'intro'; setTimer(24, begin); } else begin();
}
function begin() {
  if (G.mode === 'hear' || G.mode === 'when' || G.mode === 'phrase') { G.phase = 'answer'; setTimer(0); }
  else if (fixy()) { G.phase = 'write'; setTimer(0); }
  else { G.phase = 'act'; setTimer(0); }
}
// everyone who was there at the start must answer, even if their phone dozed off; the host can skip
const expected = () => list().filter(p => G.in.has(p.pid) && !(G.phase === 'answer' && p.pid === G.actor));
function maybeDone() {
  if (!['answer', 'write', 'vote'].includes(G.phase)) return;
  const e = expected(); if (!e.length || !e.every(p => G.ans.has(p.pid))) return;
  G.phase === 'write' ? toVote() : reveal();
}
function toVote() {
  G.entries = shuffle([...[...G.ans].map(([pid, text]) => ({ pid, text })), ...(G.q.talk ? [{ pid: 0, text: G.q.talk }] : [])]).map(e => ({ ...e, best: 0, down: 0 }));
  G.ans = new Map();
  if (G.entries.length < 2) return reveal();
  G.phase = 'vote'; setTimer(0);
}
function give(pid, n) { const p = byPid(pid); if (p && n) { p.score += n; G.res.gain[pid] = (G.res.gain[pid] || 0) + n; } }
function reveal() {
  const r = G.res = { gain: {} }, a = [...G.ans];
  if (G.mode === 'hear') {
    const n = G.q.raw.map((_, k) => a.filter(x => x[1].me === k).length), top = Math.max(...n);
    r.kinds = n.filter(Boolean).length; r.top = top ? n.map((c, k) => c === top ? k : -1).filter(k => k >= 0) : [];
    if (a.length > 1) { G.stat.hear[1]++; if (r.kinds === 1) G.stat.hear[0]++; }
    for (const [pid, x] of a) { if (r.top.includes(x.most)) give(pid, 100); const p = byPid(pid); if (p) p.log.push({ t: 'hear', k: x.me }); }
  } else if (G.mode === 'when' || G.mode === 'phrase') {
    const n = G.q.raw.map((_, k) => a.filter(x => x[1].me === k).length), top = Math.max(...n);
    r.kinds = n.filter(Boolean).length; r.top = top ? n.map((c, k) => c === top ? k : -1).filter(k => k >= 0) : [];
    if (G.mode === 'phrase') G.phrase = r.top.length ? G.q.raw[r.top[0]] : null;
  } else if (fixy()) {
    for (const [, v] of a) { if (G.entries[v.best]) G.entries[v.best].best++; if (G.entries[v.down]) G.entries[v.down].down++; }
    for (const e of G.entries) if (e.pid) give(e.pid, 100 * e.best);
    r.tip = C.tips[Math.floor(Math.random() * C.tips.length)];
  } else {
    let ok = 0;
    for (const [pid, x] of a) {
      const hit = x.me === G.q.m; if (hit) { ok++; give(pid, 100); } else if (x.sure === 2) G.stat.sure++;
      const p = byPid(pid); if (p) p.log.push({ t: 'say', hit, sure: x.sure, k: x.me, m: G.q.m });
    }
    r.ok = ok; r.n = a.length; G.stat[G.mode][0] += ok; G.stat[G.mode][1] += a.length;
    if (G.mode === 'flat' && G.q.m === 2) G.plan.splice(G.ri + 1, 0, 'later'); // a feeling was hidden: next, how to say it at a better time
  }
  G.phase = 'reveal'; setTimer(0);
}

function view(p) { // what one screen may see; p is undefined for the TV
  const v = { phase: G.phase, choice, url: base(), host: hostPid, left: G.deadline ? Math.max(0, G.deadline - Date.now()) : null,
    players: list().map(q => ({ pid: q.pid, name: q.name, av: q.av, score: q.score, on: on(q), done: !!(G.ans && G.ans.has(q.pid)), need: !G.in || G.in.has(q.pid), gain: G.phase === 'reveal' && G.res.gain[q.pid] || 0 })) };
  if (p) v.me = { pid: p.pid, name: p.name, av: p.av, host: isHost(p), done: !!(G.ans && G.ans.has(p.pid)) };
  if (G.phase === 'lobby') return v;
  if (G.phase === 'end') { v.stat = G.stat; v.phrase = G.phrase; v.tips = [0, 3, 4].map(i => C.tips[i]); return v; }
  Object.assign(v, { mode: G.mode === 'ask' && G.phase !== 'intro' ? 'fix' : G.mode, ri: G.ri, total: G.plan.length, actor: G.actor });
  if (G.phase === 'intro') return v;
  const q = G.q, shown = G.phase === 'reveal';
  v.q = { from: q.from, sent: q.sent, text: q.text };
  if (fixy()) { v.q.mean = q.mean; v.q.later = q.later; v.q.who = q.who; v.q.ask = q.ask; v.q.elf = !!q.talk; v.q.scene = q.scene; } else if (G.phase !== 'act') v.q.opts = q.ord.map(k => ({ k, t: q.raw[k] }));
  if (p && p.pid === G.actor) { v.secret = q.raw[q.m]; v.scene = q.scenes[q.m]; }
  if (G.phase === 'vote') v.entries = G.entries.map((e, i) => ({ i, text: e.text, mine: !!p && e.pid === p.pid }));
  if (shown) {
    v.res = { ...G.res, good: q.good, m: q.m, scene: q.scenes && q.scenes[q.m] };
    if (fixy()) { // only the best-loved line gets a name; everything else stays anonymous
      const top = Math.max(0, ...G.entries.map(e => e.best));
      v.entries = G.entries.map(e => ({ text: e.text, best: e.best, down: e.pid === 0 ? e.down : 0, win: top > 0 && e.best === top, elf: e.pid === 0, by: top > 0 && e.best === top ? e.pid : null }));
    } else v.picks = [...G.ans].map(([pid, x]) => ({ pid, k: x.me, sure: x.sure }));
  }
  return v;
}
const send = (res, o) => res.write(`data: ${JSON.stringify(o)}\n\n`);
function push() { checkHost(); for (const r of tvs) send(r, view()); for (const p of players.values()) for (const r of p.conns) send(r, view(p)); }

const clean = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
const int = (x, n) => Number.isInteger(x) && x >= 0 && x < n;
function act(b) {
  if (b.a === 'join') {
    const name = clean(b.name, 12); if (!name) return { error: 'Type a name first.' };
    let p = players.get(b.id);
    if (!p) {
      if (list().length >= MAX) { const gone = list().find(q => !on(q)); if (!gone || G.phase !== 'lobby') return { error: 'The sleigh is full (8 players).' }; players.delete(gone.id); }
      p = { id: crypto.randomUUID(), pid: nextPid++, score: 0, log: [], conns: new Set() }; players.set(p.id, p);
    }
    p.name = name; p.av = int(b.av, 8) ? b.av : 0; save(); push(); return { id: p.id };
  }
  const p = players.get(b.id), boss = b.tv === true || isHost(p);
  if (!p && !boss) return { error: 'gone' };
  if (boss) {
    if (b.a === 'choice' && G.phase === 'lobby' && MODES.includes(b.v)) choice = b.v;
    if (b.a === 'kick' && G.phase === 'lobby') { const q = byPid(b.pid); if (q && q !== p) { players.delete(q.id); for (const r of q.conns) r.end(); save(); } }
    if (b.a === 'start' && G.phase === 'lobby') start();
    // ph and ri say which screen the button was pressed on, so a double tap can't skip two
    else if (b.a === 'next' && b.ph === G.phase && (b.ri === undefined || b.ri === G.ri)) {
      if (G.phase === 'intro') begin(); else if (G.phase === 'act') nextRound(); else if (G.phase === 'write') toVote();
      else if (G.phase === 'answer' || G.phase === 'vote') reveal(); else if (G.phase === 'reveal') nextRound();
      else if (G.phase === 'end') G = { phase: 'lobby' };
    }
    if (b.a === 'lobby') { setTimer(0); G = { phase: 'lobby' }; }
  }
  if (p && b.ri === G.ri) {
    if (b.a === 'said' && G.phase === 'act' && p.pid === G.actor) { G.phase = 'answer'; setTimer(0); }
    if (b.a === 'answer' && G.phase === 'answer' && p.pid !== G.actor && int(b.me, G.q.raw.length)) {
      if (['hear', 'when', 'phrase'].includes(G.mode) || int(b.sure, 3)) G.ans.set(p.pid, { me: b.me, most: b.most, sure: b.sure });
    }
    if (b.a === 'write' && G.phase === 'write') { const t = clean(b.text, 90); if (t) G.ans.set(p.pid, t); }
    if (b.a === 'vote' && G.phase === 'vote' && int(b.best, G.entries.length) && G.entries[b.best].pid !== p.pid) G.ans.set(p.pid, { best: b.best, down: int(b.down, G.entries.length) && b.down !== b.best ? b.down : -1 });
    maybeDone();
  }
  push(); return { ok: 1 };
}

try { if (Date.now() - fs.statSync(SAVE).mtimeMs < 6 * 3600e3) for (const p of JSON.parse(fs.readFileSync(SAVE))) { players.set(p.id, { ...p, score: 0, log: [], conns: new Set() }); nextPid = Math.max(nextPid, p.pid + 1); } } catch (e) {}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp' };
const PUB = path.join(__dirname, 'public');
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/ping') { res.writeHead(200, { 'Access-Control-Allow-Origin': '*' }); return res.end('ho ho huh'); }
  if (u.pathname === '/say') { // the host voice: Kokoro if voice/tts.py is running, else macOS 'say'; cached per sentence
    const t = clean(u.searchParams.get('t'), 900).replace(/\[\[|\]\]/g, ' '); if (!t) { res.writeHead(404); return res.end(); }
    const f = path.join(os.tmpdir(), 'hohohuh-' + crypto.createHash('sha1').update(t).digest('hex'));
    const out = (file, type) => fs.readFile(file, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'max-age=3600' }); res.end(d); });
    const mac = () => { if (fs.existsSync(f + '.m4a')) return out(f + '.m4a', 'audio/mp4'); fs.writeFileSync(f + '.txt', t); execFile('say', ['-r', '185', '-f', f + '.txt', '-o', f + '.m4a', '--file-format=m4af', '--data-format=aac'], () => out(f + '.m4a', 'audio/mp4')); };
    if (fs.existsSync(f + '.wav')) return out(f + '.wav', 'audio/wav');
    return void fetch(`http://127.0.0.1:${TTS}/?t=${encodeURIComponent(t)}`, { signal: AbortSignal.timeout(15000) }).then(r => r.ok ? r.arrayBuffer() : Promise.reject())
      .then(b => fs.writeFile(f + '.wav', Buffer.from(b), () => out(f + '.wav', 'audio/wav'))).catch(mac);
  }
  if (u.pathname === '/events') {
    const p = players.get(u.searchParams.get('id')), tv = u.searchParams.get('tv');
    if (!p && !tv) { res.writeHead(204); return res.end(); } // 204 stops EventSource retrying
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' });
    res.on('error', () => {});
    const set = tv ? tvs : p.conns; set.add(res); push();
    const beat = setInterval(() => res.write(':\n\n'), 10000);
    req.on('close', () => { clearInterval(beat); set.delete(res); setTimeout(push, 1500); });
    return;
  }
  if (u.pathname === '/do' && req.method === 'POST') {
    let s = ''; req.on('data', d => { s += d; if (s.length > 4000) req.destroy(); });
    req.on('end', () => { let o; try { o = act(JSON.parse(s) || {}); } catch (e) { if (!(e instanceof SyntaxError)) console.error(e); o = { error: 'bad request' }; } res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); });
    return;
  }
  const f = { '/': '/phone.html', '/tv': '/tv.html' }[u.pathname] || u.pathname, file = path.join(PUB, path.normalize(f));
  if (!file.startsWith(PUB + path.sep) || !TYPES[path.extname(file)]) { res.writeHead(404); return res.end(); }
  fs.readFile(file, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)], 'Cache-Control': 'no-cache' }); res.end(d); });
}).listen(PORT, () => console.log(`Ho Ho Huh? is running.\n  TV:     ${base()}/tv\n  Phones: ${base()}`));
