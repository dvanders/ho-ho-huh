// The puppets on the snow. One clock moves them all, about 11 pictures a second, so they look hand-moved.
// Each action is a strip of eight pictures (see art/puppets.py). While people think, the puppets only think too:
// nothing walks about when there is something to read.
const W = 212, WIDE = 1800, PX = 200, HOP = [0, 12, 34, 42, 34, 12, 0, 0], SIZE = 200;
const BUSY = ['act', 'answer', 'write', 'vote'];
const strips = {}, cast = new Map();
let phaseWas = '', beat = 0, nextFun = 40;
function strip(av, clip) {
  const id = av + '-' + clip;
  if (!strips[id]) { const i = strips[id] = new Image(); i.src = 'pup/' + (clip === 'idle' ? av : id) + '.webp'; i.decode().then(() => { i.ok = true; }, () => { delete strips[id]; }); }
  return strips[id].ok ? strips[id] : null;
}
// The TV has little memory: a strip is loaded for the puppets on screen, and dropped once nobody uses it
const load = p => { for (const c of p.ghost ? ['idle', 'walk', 'wave'] : ['idle', 'walk', 'cheer', 'wave', 'think']) strip(p.av, c); };
const tidy = () => { const used = new Set([...cast.values()].map(p => String(p.av))); for (const id in strips) if (!used.has(id.split('-')[0])) delete strips[id]; };
const edge = x => x < WIDE / 2 ? -W - 80 : WIDE + 80;
function puppet(key, av, x, ghost = false) {
  const el = document.createElement('div'); el.className = 'p';
  el.innerHTML = `<div class="tick"><svg viewBox="0 0 40 40"><path d="M9 21l8 8 15-17" fill="none" stroke="#2b0f1c" stroke-width="6"/></svg></div><canvas class="av" width="${SIZE}" height="${SIZE}"></canvas><span></span>`;
  const p = { key, el, av: av % 8, x, to: x, k: Math.floor(Math.random() * 8), rest: 'idle', todo: [], cx: el.querySelector('canvas').getContext('2d'), ghost, gone: false, done: false };
  load(p);
  $('folk').appendChild(el); cast.set(key, p); return p;
}
// Queue an action: `times` loops, after `wait` ticks
const act = (p, clip, times = 1, wait = 0) => { if (p && p.todo.length < 3) p.todo.push({ clip, left: times * 8, wait }); };

// Bring the row up to date with the game
function folk() {
  const n = s.players.length, phase = s.phase + s.ri, fresh = phase !== phaseWas, first = !phaseWas; phaseWas = phase;
  const live = new Set(s.players.map(p => 'p' + p.pid));
  // Nobody here yet: the whole cast potters about in the snow
  if (!n && s.phase === 'lobby') for (let i = 0; i < 8; i++) { live.add('g' + i); if (!cast.has('g' + i)) { const x = (i + .5) * WIDE / 8 - W / 2, p = puppet('g' + i, i, first ? x : edge(x), true); p.home = p.to = x; act(p, 'wave', 2, i * 5); } }
  s.players.forEach((q, i) => {
    const key = 'p' + q.pid, x = WIDE / 2 + (i - n / 2) * W; let p = cast.get(key);
    if (!p) {
      const g = cast.get('g' + q.av % 8); // picked from the cast: that very puppet steps up
      if (g) { cast.delete(g.key); p = g; p.key = key; p.ghost = false; p.todo = []; load(p); cast.set(key, p); }
      else p = puppet(key, q.av, first ? x : edge(x));
      if (!first) act(p, 'wave', 3);
    }
    if (p.av !== q.av % 8) { p.av = q.av % 8; load(p); }
    p.home = p.to = x; p.gone = false;
    const busy = ['answer', 'write', 'vote'].includes(s.phase), done = busy && !!q.done, actor = s.phase === 'act' && q.pid === s.actor;
    if (done && !p.done) act(p, 'cheer');
    p.done = done; p.rest = busy && q.on && !q.done && q.need !== false && !(s.phase === 'answer' && q.pid === s.actor) ? 'think' : 'idle';
    p.el.className = 'p' + (q.on ? '' : ' off') + (done ? ' done' : '') + (actor ? ' act' : ''); p.el.lastChild.textContent = q.name;
    if (fresh && !first && q.on) {
      if (actor) act(p, 'wave', 3);
      else if (s.phase === 'intro') act(p, 'wave', 1, i * 4);
      else if (s.phase === 'end') act(p, 'cheer', 4, i * 3);
      else if (s.phase === 'reveal' && (s.entries || []).some(e => e.by === q.pid)) act(p, 'cheer', 3, 12);
    }
  });
  for (const p of cast.values()) if (!live.has(p.key)) { p.gone = true; p.todo = []; p.to = edge(p.x); }
}
function drawPuppet(p, clip, k, flip, up) {
  const i = strip(p.av, clip) || strip(p.av, 'idle'), c = p.cx; if (!i) return;
  c.clearRect(0, 0, SIZE, SIZE); c.save(); if (flip) { c.translate(SIZE, 0); c.scale(-1, 1); }
  c.drawImage(i, k * PX, 0, PX, PX, 0, 0, SIZE, SIZE); c.restore();
  p.cx.canvas.style.transform = up ? `translateY(-${up}px)` : '';
}
setInterval(() => {
  if (!s) return; beat++;
  // A little life between questions: someone waves, hops, or takes a short stroll
  if (!BUSY.includes(s.phase) && beat > nextFun) {
    nextFun = beat + (s.phase === 'end' ? 10 : s.players.length ? 45 : 22) + Math.floor(Math.random() * 25);
    const free = [...cast.values()].filter(p => !p.gone && p.x === p.to && !p.todo.length && !p.el.classList.contains('off')), p = free[Math.floor(Math.random() * free.length)], r = Math.random();
    // a stroll never ends in a neighbour's place
    if (p) { if (s.phase === 'end') act(p, 'cheer', 3); else if (r < (p.ghost ? .6 : .3)) { const to = Math.max(0, Math.min(WIDE - W, p.home + (p.x > p.home ? -1 : 1) * (p.ghost ? 70 : 60) * (Math.random() < .5 ? 1 : -1)));
      if ([...cast.values()].every(o => o === p || (Math.abs(o.to - to) > 150 && Math.abs(o.x - to) > 150))) { p.to = to; p.back = !p.ghost; } else act(p, 'wave', 2); } else act(p, r < .75 || p.ghost ? 'wave' : 'cheer', 2); }
  }
  for (const p of cast.values()) {
    if (p.x !== p.to) { // on the way somewhere
      const d = p.to - p.x, v = Math.abs(d) > 500 ? 22 : 12; p.x = Math.abs(d) <= v ? p.to : p.x + Math.sign(d) * v; p.k = (p.k + 1) % 8;
      drawPuppet(p, 'walk', p.k, d < 0, 0); p.el.style.transform = `translateX(${Math.round(p.x)}px)`;
      if (p.x === p.to) { p.k = 0; if (p.gone) { p.el.remove(); cast.delete(p.key); tidy(); } else if (p.back) { p.back = false; p.to = p.home; } }
      continue;
    }
    p.el.style.transform = `translateX(${Math.round(p.x)}px)`;
    const a = p.todo[0];
    if (a && a.wait > 0) a.wait--;
    else if (a) { const k = 7 - (a.left - 1) % 8; drawPuppet(p, a.clip, k, false, a.clip === 'cheer' ? HOP[k] : 0); if (--a.left <= 0) { p.todo.shift(); p.k = 0; } continue; }
    if (beat % (p.rest === 'think' ? 3 : 2) === 0) p.k = (p.k + 1) % 8;
    drawPuppet(p, p.rest, p.k, false, 0);
  }
}, 90);
