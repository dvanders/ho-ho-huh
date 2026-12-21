// The TV screen. Keep to what LG's webOS 22 browser (Chromium 87) understands.
const $ = id => document.getElementById(id);
let s = null, last = '', end = 0, seenPhase = '', known = 0, leaving = 0;
$('flakes').innerHTML = Array.from({ length: 26 }, (_, i) => { const z = 8 + (i * 7) % 16; return `<i class="flake" style="left:${(i * 197) % 1900}px;width:${z}px;height:${z}px;animation-duration:${9 + (i * 5) % 11}s;animation-delay:-${(i * 3) % 17}s"></i>`; }).join('');

const qr = t => { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${n + 6}v${n + 6}H-3z"/><path fill="#2b0f1c" d="${d}"/></svg>`; };
const logo = `<svg class="logo" viewBox="0 0 980 620"><g font-family="T" text-anchor="middle" stroke="#2b0f1c" stroke-width="40" stroke-linejoin="round" paint-order="stroke"><text x="270" y="220" font-size="230" fill="#fff" transform="rotate(-8 270 220)">HO</text><text x="650" y="200" font-size="230" fill="#ffc93c" transform="rotate(5 650 200)">HO</text><text x="480" y="500" font-size="330" fill="#fff" transform="rotate(-3 480 500)">HUH?</text></g><g transform="translate(66 -14) rotate(-20 90 60) scale(1.7)"><path d="M10 74C20 18 66-6 116 28c-16-2-22 8-18 32Z" fill="#12a15a" stroke="#2b0f1c" stroke-width="7"/><rect x="0" y="62" width="110" height="24" rx="12" fill="#fff" stroke="#2b0f1c" stroke-width="7"/><circle cx="118" cy="32" r="14" fill="#fff" stroke="#2b0f1c" stroke-width="7"/></g></svg>`;
const by = pid => s.players.find(p => p.pid === pid) || { name: 'Someone', av: 0 };
const nm = pid => esc(by(pid).name);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

function stage() {
  const q = s.q, r = s.res;
  if (s.phase === 'lobby') {
    const n = s.players.filter(p => p.on).length;
    return `<div>${logo}<div><span class="btn">${n < 2 ? 'Waiting for players…' : '◀ ' + MODE[s.choice][0] + ' ▶'}</span><p style="margin-top:26px;font-size:32px">${n < 2 ? 'You need at least two.' : MODE[s.choice][1] + '<br>Press OK to start.'}</p></div></div>
    <div class="card join"><b>Grab your phone!</b>${qr(s.url)}<p>Scan me, or open<br>${esc(s.url.replace('http://', ''))}</p></div>`;
  }
  if (s.phase === 'intro') return `<h1>${MODE[s.mode][0]}</h1><div class="card" style="font-size:52px;max-width:1300px;margin-top:50px">${MODE[s.mode][1]}</div>`;
  if (s.phase === 'act') return `<div class="ctx">All eyes on <b style="color:var(--gold)">${nm(s.actor)}</b>!</div><div class="shout">“${q.text}”</div><p class="sub">${s.mode === 'say' ? 'They have a secret meaning. Listen to HOW they say it.' : 'They have a secret meaning, and must hide it. Beep boop.'}</p>`;
  if (s.phase === 'answer') return `${q.ctx ? `<div class="ctx">${q.ctx}</div>` : `<div class="ctx">${nm(s.actor)} ${s.mode === 'flat' ? 'beeped' : 'said'}:</div>`}<div class="shout">“${q.text}”</div><p class="sub">${s.mode === 'hear' ? 'What does it mean to YOU? Answer on your phone.' : 'What did ' + nm(s.actor) + ' mean? Answer on your phone.'}</p>`;
  if (s.phase === 'write') return `<div class="ctx">Oops. This came out:</div><div class="shout">“${q.text}”</div><div class="card" style="margin-top:80px;font-size:44px">What you really mean: ${q.mean}</div><p class="foot">Rewrite it on your phone. Clear AND kind!</p>`;
  if (s.phase === 'vote') return `<h2>Which one would you like to hear?</h2><p style="font-size:34px;margin-top:10px">It should mean: ${q.mean}</p><div class="ents">${s.entries.map(e => `<div class="card ent">${esc(e.text)}</div>`).join('')}</div>`;
  if (s.phase === 'reveal' && s.mode === 'fix') {
    const w = s.entries.filter(e => e.win), who = w.map(e => e.elf ? 'a cheeky elf' : nm(e.by));
    return `<h2>${w.length ? 'Best wrapped: ' + list(who) + '!' : 'Nobody voted!'}</h2><div class="ents">${s.entries.map(e => `<div class="card ent ${e.win ? 'win' : ''}">${esc(e.text)}${e.elf ? '<small style="color:#0b7a45">The elf wrote this one!</small>' : ''}${e.best && !e.win ? `<small style="color:#2b0f1c">${e.best} ${e.best > 1 ? 'votes' : 'vote'}</small>` : ''}${e.down ? `<small>${e.down} ${e.down > 1 ? 'people' : 'person'} felt talked down to</small>` : ''}</div>`).join('')}</div>
    <p class="foot">Another way: <b>“${r.good}”</b></p><p class="foot" style="margin-top:12px">Tip: ${r.tip}</p>`;
  }
  if (s.phase === 'reveal') {
    const hear = s.mode === 'hear', un = s.picks.filter(p => p.sure === 2 && p.k !== r.m).map(p => nm(p.pid));
    let foot;
    if (hear) foot = (r.kinds > 1 ? `Same words. <b>${r.kinds} different messages.</b>` : r.kinds ? '<b>Everyone heard the same thing.</b> It\'s a Christmas miracle!' : 'Nobody answered!') + `<br>Clearer: <b>“${r.good}”</b>`;
    else foot = `${r.ok} of ${r.n} understood ${nm(s.actor)}.` + (un.length ? ` <b>${list(un)} felt certain!</b>` : '');
    return `<div class="shout small">“${q.text}”</div>${hear ? '' : `<p style="font-size:36px;margin-top:22px">${nm(s.actor)} meant…</p>`}<div class="opts" style="--n:${q.opts.length}${hear ? '' : ';margin-top:20px'}">${q.opts.map(o => `<div class="card opt ${!hear && o.k === r.m ? 'win' : ''}"><span>${o.t}</span><div class="who">${s.picks.filter(p => p.k === o.k).map((p, i) => `<div style="animation-delay:${.6 + i * .25}s">${face(by(p.pid).av)}${nm(p.pid)}</div>`).join('')}</div></div>`).join('')}</div><p class="foot">${foot}</p>`;
  }
  const t = Math.max(0, ...s.players.map(p => p.score)), win = s.players.filter(p => p.score === t).map(p => esc(p.name)), f = s.stat;
  return `<h1 style="font-size:88px">${list(win)} ${win.length > 1 ? 'win' : 'wins'}!</h1><div class="stat">
  ${f.say[1] ? `<div class="card"><div class="big">${f.say[0]} of ${f.say[1]}</div>right when it was said with feeling</div>` : ''}
  ${f.flat[1] ? `<div class="card"><div class="big">${f.flat[0]} of ${f.flat[1]}</div>right when it was said like a robot</div>` : ''}
  ${f.hear[1] ? `<div class="card"><div class="big">${f.hear[0]} of ${f.hear[1]}</div>messages that everyone read the same way</div>` : ''}
  ${f.say[1] + f.flat[1] ? `<div class="card"><div class="big">${f.sure}</div>${f.sure === 1 ? 'time' : 'times'} someone was certain, and wrong</div>` : ''}</div>
  <p class="foot" style="font-size:46px">Magic words for the holidays: <b>“How did you mean that?”</b></p>`;
}
function draw() {
  document.body.className = s.phase === 'lobby' || s.phase === 'end' ? '' : s.mode;
  const h = stage(); if (h !== last) { last = h; $('stage').className = s.phase === 'lobby' ? 'lob' : ''; $('stage').innerHTML = h; }
  $('round').textContent = s.total && s.phase !== 'end' ? `Round ${s.ri + 1} of ${s.total}` : '';
  const f = s.players.map(p => `<div class="p ${p.on ? '' : 'off'} ${p.done && ['answer', 'write', 'vote'].includes(s.phase) ? 'done' : ''} ${s.phase === 'act' && p.pid === s.actor ? 'act' : ''}">${p.gain ? `<div class="gain">+${p.gain}</div>` : ''}<div class="tick"><svg viewBox="0 0 40 40"><path d="M9 21l8 8 15-17" fill="none" stroke="#2b0f1c" stroke-width="6"/></svg></div>${face(p.av)}${esc(p.name)}${s.phase === 'lobby' ? '' : `<div class="pts">${p.score}</div>`}</div>`).join('');
  if ($('folk').h !== f) { $('folk').innerHTML = $('folk').h = f; }
  const key = s.phase + s.ri; if (key !== seenPhase) { sound(s.phase); seenPhase = key; }
  const d = s.players.filter(p => p.done || s.phase === 'lobby').length; if (d > known) ding(); known = d;
  music(s.phase === 'lobby');
}
setInterval(() => { const c = $('clock'), on = s && s.left !== null && s.phase !== 'intro'; c.hidden = !on; c.style.display = on ? 'flex' : 'none'; if (on) { const n = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (c.textContent !== '' + n) { c.textContent = n; if (n <= 5 && n > 0) note(880, 0, .08, .1); } c.className = n <= 10 ? 'low' : ''; } }, 200);

// Sound: little synthesised bells. "Deck the Halls" is in the public domain.
let ac = null, mute = false, tune = null;
function note(f, at, len, vol) {
  if (mute) return; try { ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + at, g = ac.createGain(); g.connect(ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    for (const [m, type] of [[1, 'triangle'], [3, 'sine']]) { const o = ac.createOscillator(), h = ac.createGain(); h.gain.value = m === 1 ? 1 : .25; o.type = type; o.frequency.value = f * m; o.connect(h); h.connect(g); o.start(t); o.stop(t + len); }
  } catch (e) {}
}
const hz = n => 440 * Math.pow(2, (n - 69) / 12), ding = () => { note(hz(84), 0, .4, .12); note(hz(88), .08, .5, .12); };
function sound(p) { const m = { intro: [72, 76, 79, 84], act: [67, 72], answer: [76, 79], write: [76, 79], vote: [76, 79], reveal: [72, 71, 72, 74, 76], end: [72, 72, 79, 76, 79, 84] }[p]; if (m) m.forEach((n, i) => note(hz(n), i * .13, .6, .14)); }
const DECK = [[79, 1.5], [77, .5], [76, 1], [74, 1], [72, 1], [74, 1], [76, 1], [72, 1], [74, .5], [76, .5], [77, .5], [74, .5], [76, 1.5], [74, .5], [72, 1], [71, 1], [72, 2]];
function music(on) {
  if (!on) { clearTimeout(tune); tune = null; return; } if (tune) return;
  const loop = i => { const [n, b] = DECK[i]; if (!document.hidden) note(hz(n), 0, .7, .05); tune = setTimeout(() => loop((i + 1) % DECK.length), b * 330 + (i === DECK.length - 1 ? 1500 : 0)); }; loop(0);
}

const send = o => fetch('/do', { method: 'POST', body: JSON.stringify({ tv: true, ...o }) }).catch(() => {});
const say = (t, ms) => { $('msg').textContent = t; $('msg').style.display = t ? 'block' : 'none'; if (ms) setTimeout(() => say(''), ms); };
addEventListener('keydown', e => {
  if (!s) return; const k = e.keyCode, m = Object.keys(MODE);
  if (k === 13 && !e.repeat) send({ a: s.phase === 'lobby' ? 'start' : 'next', ph: s.phase, ri: s.ri });
  else if ((k === 37 || k === 39) && s.phase === 'lobby') send({ a: 'choice', v: m[(m.indexOf(s.choice) + (k === 39 ? 1 : m.length - 1)) % m.length] });
  else if (k === 40) { mute = !mute; say(mute ? 'Sound off' : 'Sound on', 1500); }
  else if (k === 461 || k === 27) { if (Date.now() - leaving < 3000) { if (window.PalmSystem && PalmSystem.platformBack) PalmSystem.platformBack(); else window.close(); } else { leaving = Date.now(); say('Press Back again to leave the game', 3000); } }
  else return; e.preventDefault();
});
const es = new EventSource('/events?tv=1');
es.onmessage = e => { s = JSON.parse(e.data); if (s.left !== null) end = Date.now() + s.left; if ($('msg').textContent.startsWith('Lost')) say(''); draw(); };
es.onerror = () => say('Lost the game server. Is the Mac awake? Trying again…');
