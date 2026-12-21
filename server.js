// Ho Ho Huh? game server. No dependencies: node server.js
const { execFile } = require('child_process');
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
globalThis.crypto = globalThis.crypto || crypto.webcrypto;
const PORT = +process.env.PORT || 8412, TTS = +process.env.TTS_PORT || PORT + 1, FAST = +process.env.FAST || 1; // FAST divides timers, for tests
const lanIP = () => {
  const all = Object.entries(os.networkInterfaces()).flatMap(([n, a]) => a.filter(x => x.family === 'IPv4' && !x.internal).map(x => ({ n, ip: x.address })));
  return (all.find(x => x.n === 'en0') || all.find(x => /^(en|eth|wl)/.test(x.n)) || all[0] || { ip: '127.0.0.1' }).ip;
};
const base = () => process.env.GAME_URL || `http://${lanIP()}:${PORT}`;

// The game is written down after every change, so a restart within six hours carries on where it was
const SAVE = path.join(os.tmpdir(), 'hohohuh-players-' + PORT + '.json');
const game = require('./game.js')({ base, FAST, save: o => fs.writeFile(SAVE, JSON.stringify(o), () => {}) }), { act, clean } = game;
try { if (Date.now() - fs.statSync(SAVE).mtimeMs < 6 * 3600e3) game.restore(JSON.parse(fs.readFileSync(SAVE))); } catch (e) {}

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
    res.on('error', () => {}); let started = false;
    const conn = { write: t => { if (!started) { started = true; res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store' }); } res.write(t); }, end: () => res.end() };
    const leave = game.join(conn, { id: u.searchParams.get('id'), tv: u.searchParams.get('tv') });
    if (!leave) { res.writeHead(204); return res.end(); } // 204 stops EventSource retrying
    const beat = setInterval(() => res.write(':\n\n'), 10000);
    req.on('close', () => { clearInterval(beat); leave(); });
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
