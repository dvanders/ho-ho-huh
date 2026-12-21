const m = document.getElementById('m');
const store = { get: k => { try { return localStorage.getItem('hhh.' + k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem('hhh.' + k, v); } catch (e) {} } };
let id = store.get('id'), s = null, es = null, last = '', key = '', c = {}, av = +(store.get('av') || Math.floor(Math.random() * 8)), err = '';
const S = ['Just guessing', 'Fairly sure', 'Certain'];
const press = (k, v, t) => `<button data-c="${k}" data-v="${v}" aria-pressed="${c[k] === v}">${t}</button>`;
const wait = (h, t = 'Look at the TV.') => `<div class="mid">${face(s.me.av)}<h1>${h}</h1><p>${t}</p></div>`;
const next = (t, skip) => s.me.host ? `<div class="end"><button class="${skip ? 'quiet' : 'go'}" data-a="next">${t}</button></div>` : '';

function join() { return `<h1>Ho Ho Huh?</h1><p>The Christmas party game. Who are you?</p><input id="name" aria-label="Your name" placeholder="Your name" maxlength="12" autocomplete="off" value="${esc(store.get('name') || '')}"><div class="g4">${AV.map((a, i) => `<button data-av="${i}" aria-label="${a[0]}" aria-pressed="${av === i}">${face(i)}</button>`).join('')}</div><p role="alert">${esc(err)}</p><div class="end"><button class="go" data-a="join">Jump in</button></div>`; }
function log() {
  const h = s.log.filter(x => x.t === 'hear'), y = s.log.filter(x => x.t === 'say'), cnt = ks => h.filter(x => ks.includes(x.k)).length;
  if (!h.length && !y.length) return '';
  return `<div class="card st"><h2>Just for you</h2><p>Nobody else sees this.</p>${h.length ? `<p>Messages you read as friendly: ${cnt([0])}<br>As plain information: ${cnt([1])}<br>As a dig or a complaint: ${cnt([2, 3])}</p>` : ''}${y.length ? `<p>You guessed right ${y.filter(x => x.hit).length} of ${y.length} times.<br>Certain, but wrong: ${y.filter(x => !x.hit && x.sure === 2).length}<br>Heard annoyance that wasn't there: ${y.filter(x => x.k === 2 && x.m !== 2).length}</p>` : ''}<p>It's only a few rounds, so don't read too much into it.</p></div>`;
}
function body() {
  const q = s.q, me = s.me;
  if (s.phase === 'lobby') return me.host ? `<h1>You're the host</h1><p>Pick a game. Start when everyone's on the TV.</p><div class="st">${Object.keys(MODE).map(k => `<button data-mode="${k}" aria-pressed="${s.choice === k}">${MODE[k][0]}</button>`).join('')}</div>${s.players.length > 1 ? `<div class="st"><h2>Players</h2>${s.players.filter(p => p.pid !== me.pid).map(p => `<div class="row"><span>${esc(p.name)}${p.on ? '' : ' (away)'}</span><button class="quiet" data-kick="${p.pid}">Remove</button></div>`).join('')}</div>` : ''}<div class="end"><button class="go" data-a="start" ${s.players.filter(p => p.on).length < 2 ? 'disabled' : ''}>Start</button></div>` : wait("You're in!", 'Waiting for the host to start.');
  if (s.phase === 'end') return `<h1>That's the game!</h1>${log()}${next('Back to the start')}`;
  if (s.phase === 'intro') return wait(MODE[s.mode][0], MODE[s.mode][1]) + next("Let's go");
  if (s.phase === 'act') return me.pid === s.actor ? `<h1>It's your turn!</h1><p>Your sentence:</p><div class="card"><h1>“${q.text}”</h1></div><p>What you secretly mean:</p><div class="card" style="background:var(--gold)"><h2>${s.secret}</h2></div><p>${s.mode === 'say' ? 'Say only the sentence, out loud. Use your voice and face so they get what you mean.' : 'Say only the sentence, out loud, like a robot. No tone, no face. You score when they guess wrong!'}</p><div class="end"><button class="go" data-a="said">I've said it</button></div>` : wait('Shh! Listen.', 'Watch closely.') + next('Skip this turn', 1);
  if (s.phase === 'answer') {
    if (me.pid === s.actor) return wait('Poker face!', "Don't give it away.") + next('Skip the wait', 1);
    if (me.done) return wait('Got it!', 'Waiting for the others.') + next('Skip the wait', 1);
    const hear = s.mode === 'hear', ok = c.me !== undefined && c[hear ? 'most' : 'sure'] !== undefined;
    return `<h2>“${q.text}”</h2><p>${hear ? 'What does it mean to you? There is no wrong answer.' : 'What did they mean?'}</p><div class="st">${q.opts.map(o => press('me', o.k, o.t)).join('')}</div>
    ${hear ? (c.me === undefined ? '' : `<p>And what will most people pick?</p><div class="st">${q.opts.map(o => press('most', o.k, o.t)).join('')}</div>`) : `<p>How sure are you?</p><div class="g3">${S.map((t, i) => press('sure', i, t)).join('')}</div>`}<div class="end"><button class="go" data-a="answer" ${ok ? '' : 'disabled'}>Lock it in</button></div>`;
  }
  if (s.phase === 'write') return me.done ? wait('Wrapped!', 'Waiting for the others.') + next('Skip the wait', 1) : `<p>This came out:</p><h2>“${q.text}”</h2><p>What you really mean:</p><div class="card">${q.mean}</div><label for="t">Say it so it's clear and kind:</label><textarea id="t" maxlength="90" placeholder="Type it the way you'd say it"></textarea><div class="end"><button class="go" data-a="write">Send it</button></div>`;
  if (s.phase === 'vote') return me.done ? wait('Voted!', 'Waiting for the others.') + next('Skip the wait', 1) : `<h2>Which one would you like to hear?</h2><div class="st">${s.entries.filter(e => !e.mine).map(e => press('best', e.i, esc(e.text))).join('')}</div>${c.best === undefined ? '' : `<p>Did any of them talk down to you? (Secret, and you can skip it.)</p><div class="st">${s.entries.filter(e => !e.mine && e.i !== c.best).map(e => press('down', e.i, esc(e.text))).join('')}</div>`}<div class="end"><button class="go" data-a="vote" ${c.best === undefined ? 'disabled' : ''}>Vote</button></div>`;
  const g = s.players.find(p => p.pid === me.pid).gain;
  return wait(g ? `+${g}!` : 'Look at the TV!', s.mode === 'hear' ? 'Ask someone who picked differently: what made you hear it that way?' : s.mode === 'fix' ? 'Which one would work in real life?' : 'Ask them: what gave it away?') + next(s.ri + 1 < s.total ? 'Next round' : 'See who won');
}
function draw() {
  let h;
  if (!s) h = id ? '<div class="mid"><h1>Finding the sleigh…</h1></div>' : join();
  else { const k = s.phase + s.ri; if (k !== key) { key = k; c = {}; scrollTo(0, 0); } document.body.className = ['lobby', 'end'].includes(s.phase) ? '' : s.mode; const p = s.players.find(p => p.pid === s.me.pid); h = `<header>${face(s.me.av)}<span>${esc(s.me.name)}${s.phase === 'lobby' ? '' : ' · ' + p.score}</span></header>` + body(); }
  if (h !== last) { last = h; m.innerHTML = h; }
}
const post = o => fetch('/do', { method: 'POST', body: JSON.stringify({ id, ph: s && s.phase, ri: s ? s.ri : undefined, ...o }) }).then(r => r.json()).catch(() => ({ error: "Can't reach the game. Are you on the home Wi-Fi?" }));
function connect() {
  if (es) es.close(); if (!id) return draw();
  es = new EventSource('/events?id=' + id);
  es.onmessage = e => { s = JSON.parse(e.data); draw(); };
  es.onerror = () => { if (es.readyState === 2) { id = null; s = null; key = ''; document.body.className = ''; draw(); } }; // server no longer knows us
}
m.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  if (d.av) { store.set('name', document.getElementById('name').value); av = +d.av; store.set('av', av); return draw(); }
  if (d.mode) return post({ a: 'choice', v: d.mode });
  if (d.kick) return post({ a: 'kick', pid: +d.kick });
  if (d.c) { c[d.c] = d.c === 'down' && c.down === +d.v ? undefined : +d.v; if (d.c === 'best' && c.down === c.best) c.down = undefined; return draw(); }
  if (d.a === 'join') { const name = document.getElementById('name').value.trim(); store.set('name', name); const r = await post({ a: 'join', id: store.get('id'), name, av }); if (r.id) { id = r.id; store.set('id', id); err = ''; connect(); } else { err = r.error; draw(); } return; }
  if (d.a === 'write') { const text = document.getElementById('t').value.trim(); if (text) post({ a: 'write', text }); return; }
  post({ a: d.a, ...c });
});
m.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'name') m.querySelector('[data-a=join]').click(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && id) connect(); });
connect();
