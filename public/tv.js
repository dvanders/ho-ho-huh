// The TV screen. Keep to what LG's webOS 22 browser (Chromium 87) understands.
const $ = id => document.getElementById(id);
// Everything is laid out for 1920x1080, like the TV. Any other window shows the same picture, scaled to fit.
function fit() { const w = innerWidth, h = innerHeight, k = Math.min(w / 1920, h / 1080); document.body.style.transform = k === 1 && w === 1920 ? '' : `translate(${(w - 1920 * k) / 2}px,${(h - 1080 * k) / 2}px) scale(${k})`; }
addEventListener('resize', fit); fit();
let s = null, last = '', end = 0, seenPhase = '', known = 0, leaving = 0, since = 0, nudged = 0, names = '';
$('flakes').innerHTML = Array.from({ length: 26 }, (_, i) => { const z = 8 + (i * 7) % 16; return `<i class="flake" style="left:${(i * 197) % 1900}px;width:${z}px;height:${z}px;animation-duration:${9 + (i * 5) % 11}s;animation-timing-function:steps(${(9 + (i * 5) % 11) * 10});animation-delay:-${(i * 3) % 17}s"></i>`; }).join('');

const qr = t => { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><path fill="#fff" d="M-3-3h${n + 6}v${n + 6}H-3z"/><path fill="#2b0f1c" d="${d}"/></svg>`; };
const logo = `<img class="logo" src="pup/logo.webp" alt="Ho Ho Huh?">`;
const fone = (q, sm) => `<div class="fone ${sm ? 'sm' : ''}"><div class="top"><span class="dot">${q.from[0]}</span>${q.from}</div><div class="msgs">${q.sent ? `<div class="bub me">${q.sent}</div>` : '<small>Today, 9:02 PM</small>'}<div class="bub them">${q.text}</div></div></div>`;
const by = pid => s.players.find(p => p.pid === pid) || { name: 'Someone', av: 0 };
const nm = pid => esc(by(pid).name);
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

function stage() {
  const q = s.q, r = s.res;
  if (s.phase === 'lobby') {
    const n = s.players.filter(p => p.on).length;
    return `<div>${logo}<div><span class="btn">${n < 2 ? 'Waiting for players…' : '◀ ' + MODE[s.choice][0] + ' ▶'}</span><p style="margin-top:16px;font-size:32px">${n < 2 ? 'You need at least two.' : MODE[s.choice][1] + '<br>Press OK on the remote, or Start on the host\'s phone.'}</p></div></div>
    <div class="card join"><b>Grab your phone!</b>${qr(s.url)}<p>Scan me, or open<br>${esc(s.url.replace(/^https?:\/\//, '').split('/?r=')[0])}${s.url.includes('?r=') ? `<br>Code: <b style="display:inline;font-size:40px">${esc(s.url.split('?r=')[1])}</b>` : ''}</p></div>`;
  }
  if (s.phase === 'intro') return `<h1>${MODE[s.mode][0]}</h1><div class="card" style="font-size:52px;max-width:1300px;margin-top:50px">${MODE[s.mode][1]}</div>`;
  if (s.phase === 'act') return `<div class="ctx">All eyes on <b style="color:var(--gold)">${nm(s.actor)}</b>!</div><div class="shout">“${q.text}”</div><p class="sub">${s.mode === 'say' ? `${nm(s.actor)}: read the story on your phone and feel it. Then say this, and let it show!` : `${nm(s.actor)} is reading a story and feeling something strongly.<br>An experiment: ${nm(s.actor)} will <b style="color:var(--gold)">try to hide it</b>. Flat voice, blank face.`}<br>Everyone else: watch and listen. What is going on inside ${nm(s.actor)}?</p>`;
  if (s.phase === 'answer' && s.mode === 'hear') return `<div class="chat">${fone(q)}<div class="ask">${q.sent ? 'You sent a text. This came back.' : 'This text arrives.'}<p>Everyone: imagine it's YOUR phone. What does “${q.text}” mean to you?<br>Answer on your own phone. There is no right answer.</p></div></div>`;
  if (s.phase === 'answer' && s.mode === 'when') return `<div class="ctx">Picture this…</div><div class="card" style="font-size:52px;max-width:1500px;margin-top:40px">${q.text}</div><p class="sub">Everyone: would you say something <b style="color:var(--gold)">right now</b>, after <b style="color:var(--gold)">ten minutes</b>, or on <b style="color:var(--gold)">a calm day</b>?<br>Answer on your phone. People often differ on this.</p>`;
  if (s.phase === 'answer' && s.mode === 'phrase') return `<h2>Last one: our family phrase</h2><div class="card" style="font-size:46px;max-width:1400px;margin-top:40px">Sometimes you can't tell how someone meant it. So you ask.</div><p class="sub">Everyone: which question would you be happy to be asked?<br>Pick on your phone.</p>`;
  if (s.phase === 'answer') return `<div class="ctx">${nm(s.actor)} ${s.mode === 'flat' ? 'beeped' : 'said'}:</div><div class="shout">“${q.text}”</div><p class="sub">${'Everyone except ' + nm(s.actor) + ': what was ' + nm(s.actor) + ' feeling inside? Answer on your phone.'}</p>`;
  if (s.phase === 'write' && q.ask) return `<div class="ctx" style="font-size:38px;max-width:1500px">${q.scene}<br>${q.from} says:</div><div class="shout">“${q.text}”</div><div class="card" style="margin-top:60px;font-size:40px">The snap reply would be: “${q.mean}”</div><p class="foot">Everyone: write a question that checks what they meant.<br>Curious, not accusing.</p>`;
  if (s.phase === 'write' && q.later) return `<h2>One week later…</h2><div class="card" style="font-size:40px;max-width:1400px;margin-top:30px">${nm(q.who)} said “${q.text}”<br>What was going on: ${q.mean}</div><p class="foot">Now it's a calm moment. What could ${nm(q.who)} say? Clear and direct, no dig.<br>Everyone, ${nm(q.who)} too: write it on your phone.</p>`;
  if (s.phase === 'write') return `<div class="ctx" style="font-size:38px;max-width:1500px">${q.scene}<br>Oops. This comes out of your mouth:</div><div class="shout">“${q.text}”</div><div class="card" style="margin-top:60px;font-size:40px">What you really mean: ${q.mean}</div><p class="foot">Everyone: rewrite it on your phone. Clear and direct. No dig, no talking down.</p>`;
  if (s.phase === 'vote') return `<h2>Everyone: which one would you like to ${q.ask ? 'be asked' : 'hear'}?</h2><p style="font-size:34px;margin-top:10px">${q.ask ? 'Instead of snapping “' + q.mean + '”' : (q.later ? 'One week later. What was going on' : 'It should mean') + ': ' + q.mean}</p><div class="ents ${s.entries.length > 6 ? 'many' : ''}">${s.entries.map(e => `<div class="card ent">${esc(e.text)}</div>`).join('')}</div>`;
  if (s.phase === 'reveal' && s.mode === 'fix') {
    const w = s.entries.filter(e => e.win), who = w.map(e => e.elf ? 'a cheeky elf' : nm(e.by));
    return `<h2>${w.length ? 'Most people liked: ' + list(who.map(w => w + "'s")) + '!' : 'Nobody voted!'}</h2><div class="ents ${s.entries.length > 6 ? 'many' : ''}">${s.entries.map(e => `<div class="card ent ${e.win ? 'win' : ''}">${esc(e.text)}${e.elf ? '<small style="color:#0b7a45">The elf wrote this one!</small>' : ''}${e.best && !e.win ? `<small style="color:#2b0f1c">${e.best} ${e.best > 1 ? 'votes' : 'vote'}</small>` : ''}${e.down ? `<small>${e.down} ${e.down > 1 ? 'people' : 'person'} felt talked down to</small>` : ''}</div>`).join('')}</div>
    <p class="foot">${r.good ? `Another way: <b>“${r.good}”</b>` : ''}${s.entries.length > 6 ? '' : (r.good ? '<br>' : '') + 'Tip: ' + r.tip}</p>`;
  }
  if (s.phase === 'reveal' && s.mode === 'phrase') return `<h2>${r.top.length ? 'Our check-in phrase' : 'Nobody voted!'}</h2>${r.top.length ? `<div class="shout small">“${q.opts.find(o => o.k === r.top[0]).t}”</div>` : ''}<div class="opts" style="--n:${q.opts.length};gap:14px;margin-top:24px">${q.opts.map(o => `<div class="card opt ${r.top.includes(o.k) ? 'win' : ''}" style="font-size:25px;min-height:210px;padding:16px 12px"><span>${o.t}</span><div class="who">${s.picks.filter(p => p.k === o.k).map(p => `<div>${face(by(p.pid).av)}</div>`).join('')}</div></div>`).join('')}</div><p class="foot">When you can't tell how someone meant it: ask. It's on your phone to keep.</p>`;
  if (s.phase === 'reveal' && s.mode === 'when') return `<p style="font-size:36px;max-width:1500px">${q.text}</p><div class="opts" style="--n:3;margin-top:20px">${q.opts.map(o => `<div class="card opt"><span>${o.t}</span><div class="who">${s.picks.filter(p => p.k === o.k).map((p, i) => `<div style="animation-delay:${.6 + i * .25}s">${face(by(p.pid).av)}${nm(p.pid)}</div>`).join('')}</div></div>`).join('')}</div><p class="foot" style="margin-top:18px;font-size:34px">${r.kinds > 1 ? 'We would not all pick the same moment. <b>When you say it is a choice too.</b>' : r.kinds ? '<b>We all picked the same moment.</b>' : 'Nobody answered!'}</p><div class="clear" style="grid-template-columns:1fr"><div style="font-size:30px"><b>One idea</b>${r.good}</div></div>`;
  if (s.phase === 'reveal') {
    const hear = s.mode === 'hear', un = s.picks.filter(p => p.sure === 2 && p.k !== r.m).map(p => nm(p.pid));
    let foot;
    if (hear) foot = (r.kinds > 1 ? `Same words. <b>${r.kinds} different messages.</b>` : r.kinds ? '<b>Everyone heard the same thing.</b> It\'s a Christmas miracle!' : 'Nobody answered!') + (r.kinds ? '<br>Clear ways to say it, whichever you mean:' : '');
    else foot = `${r.ok} of ${r.n} could tell.` + (s.mode === 'flat' ? (r.ok === r.n && r.n ? `<br>${nm(s.actor)} tried to hide it, and it leaked out anyway. <b>Feelings show.</b>` : (r.m === 1 ? `<br>There was no big feeling to hide, and ${r.n - r.ok} of us still read one into it.` : `<br>Hiding it did not make it go away. We just had to guess, and ${r.n - r.ok} of us guessed wrong.`) + `  <b>When we can't see the feeling, we guess. A few words help more than a blank face.</b>`) : '');
    return `${hear ? '' : `<div class="shout small">“${q.text}”</div>`}${hear ? `<p style="font-size:36px">${q.from} wrote <b style="color:var(--gold)">“${q.text}”</b>. Here is what each of us read:</p>` : `<p style="font-size:34px;margin-top:18px;max-width:1500px">What was going on for ${nm(s.actor)}: <b style="color:var(--gold)">${r.scene}</b></p>`}<div class="opts" style="--n:${q.opts.length}${hear ? '' : ';margin-top:20px'}">${q.opts.map(o => `<div class="card opt ${!hear && o.k === r.m ? 'win' : ''}"><span>${o.t}</span><div class="who">${s.picks.filter(p => p.k === o.k).map((p, i) => `<div style="animation-delay:${.6 + i * .25}s">${face(by(p.pid).av)}${nm(p.pid)}</div>`).join('')}</div></div>`).join('')}</div><p class="foot" style="margin-top:18px;font-size:34px">${foot}</p>${hear && r.kinds ? `<div class="clear">${['If you mean it kindly', 'If it is just information', 'If you are not happy'].map((t, i) => `<div><b>${t}</b>“${r.good[i]}”</div>`).join('')}</div>` : ''}`;
  }
  const f = s.stat;
  return `<h1 style="font-size:88px">That's a wrap!</h1><p style="font-size:40px;margin-top:24px">No winners, no losers. Here is how we did as a team:</p><div class="stat">
  ${f.say[1] ? `<div class="card"><div class="big">${f.say[0]} of ${f.say[1]}</div>times the meaning got through, said with feeling</div>` : ''}
  ${f.flat[1] ? `<div class="card"><div class="big">${f.flat[0]} of ${f.flat[1]}</div>times the meaning got through, said like a robot</div>` : ''}
  ${f.hear[1] ? `<div class="card"><div class="big">${f.hear[0]} of ${f.hear[1]}</div>messages that everyone read the same way</div>` : ''}
  ${f.say[1] + f.flat[1] ? `<div class="card"><div class="big">${f.sure}</div>${f.sure === 1 ? 'time' : 'times'} someone felt certain, and heard something else</div>` : ''}</div>
  <p class="foot" style="font-size:46px">Our check-in phrase for the holidays: <b>“${esc(s.phrase || 'Quick check: how did you mean that?')}”</b></p>`;
}
function draw() {
  document.body.className = s.phase === 'lobby' || s.phase === 'end' ? '' : s.mode;
  const h = stage(); if (h !== last) { last = h; $('stage').className = s.phase === 'lobby' ? 'lob' : ''; $('stage').innerHTML = h; }
  $('round').textContent = s.total && s.phase !== 'end' ? `Round ${s.ri + 1} of ${s.total}` : '';
  folk();
  const hostName = esc(by(s.host).name), w = waiting();
  $('wait').innerHTML = '<span>' + (s.phase === 'lobby' ? (s.players.length ? 'Host: ' + hostName + ' picks the game' : 'The first person to join is the host.')
    : s.phase === 'act' ? 'Waiting for ' + nm(s.actor) + ' to say it'
    : ['answer', 'write', 'vote'].includes(s.phase) ? 'Waiting for: ' + list(w.map(p => esc(p.name)))
    : s.phase === 'intro' ? 'Get ready…' : s.phase === 'end' ? hostName + ' (host): press Back to the start' : hostName + ' (host): press Next on your phone when everyone is ready') + '</span>';
  const joined = s.players.map(p => p.name).join(); if (s.phase === 'lobby' && joined !== names && s.players.length) { const p = s.players[s.players.length - 1]; if (draw.n !== undefined && s.players.length > draw.n) speak(p.name + ' is in!' + (s.players.length === 1 ? ' ' + p.name + ', you are the host. You pick the game, and you press Next.' : '')); } names = joined; draw.n = s.players.length;
  const key = s.phase + s.ri; if (key !== seenPhase) { sound(s.phase); seenPhase = key; since = nudged = Date.now(); const t = script(); if (t) setTimeout(() => { if (seenPhase === key) speak(t); }, 700); }
  const d = s.players.filter(p => p.done || s.phase === 'lobby').length; if (d > known) ding(); known = d;
  music(s.phase === 'lobby' ? DECK : null); // quiet while people think
}
const waiting = () => s.players.filter(p => p.need !== false && !p.done && !(s.phase === 'answer' && p.pid === s.actor));
// A gentle spoken reminder if people are still thinking after a while. Nothing moves on by itself.
setInterval(() => { if (!s || !['answer', 'write', 'vote'].includes(s.phase) || Date.now() - nudged < 50000) return; const w = waiting(); nudged = Date.now(); if (w.length && w.length < s.players.length) speak('No rush. Take your time.'); }, 2000);
// What the host voice says on each screen
function script() {
  const q = s.q, r = s.res, a = s.actor && by(s.actor).name, host = by(s.host).name, T = t => String(t).replace(/[“”"]/g, '');
  if (s.phase === 'intro') return MODE[s.mode][0] + '. ' + MODE[s.mode][1];
  if (s.phase === 'act') return a + ", it's your turn. Look at your phone. Read the little story, and really imagine it. Feel it. " + (s.mode === 'say' ? 'Then say the sentence on the screen, and let the feeling show.' : 'Now for an experiment: try to hide how you feel. Say the sentence on the screen like a robot. Flat voice. Blank face. Let us see what happens.') + ' Everyone else: ' + a + ' is feeling something' + (s.mode === 'flat' ? ', and trying to hide it' : '') + '. Watch, and listen.';
  if (s.phase === 'answer' && s.mode === 'when') return 'Picture this. ' + T(q.text) + ' Would you say something right now, after ten minutes, or on a calm day? Answer on your phone. People often differ on this.';
  if (s.phase === 'answer' && s.mode === 'phrase') return 'Last one. Sometimes you cannot tell how someone meant it. So you ask. Which question would you be happy to be asked? Pick on your phone.';
  if (s.phase === 'answer') return s.mode === 'hear' ? (q.sent ? 'You text ' + q.from.replace(/^Your /, 'your ') + ': ' + T(q.sent) + ' The reply is: ' : 'A text arrives from ' + q.from + '. It says: ') + T(q.text) + ' Everyone, what does that mean to you? Answer on your phone. There is no right answer.' : 'Now, everyone except ' + a + ': what was ' + a + ' feeling inside? Answer on your phone.';
  if (s.phase === 'write' && q.ask) return q.scene + ' ' + q.from + ' says: ' + T(q.text) + ' The snap reply would be: ' + T(q.mean) + ' Instead, everyone, write a question that checks what they meant. Curious, not accusing. Take your time.';
  if (s.phase === 'write' && q.later) return 'One week later. Remember, ' + by(q.who).name + ' said: ' + T(q.text) + ' What was really going on: ' + q.mean + ' Now it is a calm moment. Everyone, write what ' + by(q.who).name + ' could say. Clear and direct, with no dig. Take your time.';
  if (s.phase === 'write') return q.scene + ' Oops. This comes out of your mouth: ' + T(q.text) + ' But what you really mean is: ' + q.mean + ' Everyone, rewrite it on your phone, so it is clear and direct. No dig, and no talking down. Take your time.';
  if (s.phase === 'vote') return 'Here they are. ' + (q.elf ? 'One was written by a cheeky elf. ' : '') + 'Everyone, read them, then vote on your phone for the one you would like to ' + (q.ask ? 'be asked.' : 'hear.');
  if (s.phase === 'end') return "That's a wrap! Nobody wins and nobody loses. Same words, different messages, and that is normal. " + (s.phrase ? 'Our check-in phrase is: ' + T(s.phrase) : 'When you are not sure how someone meant it, ask.');
  if (s.phase !== 'reveal') return '';
  let t;
  if (s.mode === 'hear') t = (r.kinds > 1 ? 'Same words, ' + r.kinds + ' different messages.' : r.kinds ? 'Everyone heard the same thing. A Christmas miracle!' : '') + (r.kinds ? ' Nobody read it wrong. On the screen are three clear ways to say it: kind, just information, and not happy.' : '');
  else if (s.mode === 'phrase') t = r.top.length ? 'Our family check-in phrase is: ' + T(q.opts.find(o => o.k === r.top[0]).t) + ' Use it any time you are not sure how someone meant something.' : '';
  else if (s.mode === 'when') t = (r.kinds > 1 ? 'We would not all pick the same moment. When you say it is a choice too.' : r.kinds ? 'We all picked the same moment.' : '') + ' Here is one idea. ' + T(r.good);
  else if (s.mode === 'fix') { const w = s.entries.filter(e => e.win).map(e => e.elf ? 'a cheeky elf' : by(e.by).name); t = (w.length ? 'Most people liked the one by ' + list(w) + '. ' : '') + (r.good ? 'Another way to say it: ' + T(r.good) : ''); }
  else { const un = s.picks.filter(p => p.sure === 2 && p.k !== r.m).map(p => by(p.pid).name); t = 'Here is what was going on for ' + a + '. ' + r.scene + ' ' + r.ok + ' of ' + r.n + ' could tell.' + (s.mode === 'flat' ? (r.ok === r.n ? ' ' + a + ' tried to hide it, and it leaked out anyway.' : (r.m === 1 ? ' There was no big feeling to hide, and some of us still read one into it.' : ' Hiding it did not make it go away. We just had to guess.') + ' When we cannot see the feeling, we guess. A few words help more than a blank face.') + (r.m === 2 ? ' So hiding is not the answer. Next: how to say it, at a better time.' : '') : ''); }
  return t + ' ' + host + ', press Next when everyone is ready.';
}
// The voice comes from the Mac (see /say in server.js); music gets quieter while it talks
const voice = new Audio(); let duck = 1;
const ducking = v => { duck = v; if (box) box.gain.setTargetAtTime(v, ac.currentTime, .08); };
voice.onplay = () => ducking(.35); voice.onended = voice.onpause = voice.onerror = () => ducking(1);
let lastSaid = '';
function speak(t) { if (mute || !t) return; lastSaid = t; voice.src = '/say?' + room + 't=' + encodeURIComponent(t); const p = voice.play(); if (p) p.catch(e => { if (e && e.name === 'NotAllowedError') say('Press ▲ on the remote to turn the voice on'); }); }

// Sound: little synthesised bells. "Deck the Halls" is in the public domain.
let ac = null, mute = false, tune = null;
function note(f, at, len, vol, out) {
  if (mute) return; try { ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + at, g = ac.createGain(); g.connect(out || ac.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    for (const [m, type] of [[1, 'triangle'], [3, 'sine']]) { const o = ac.createOscillator(), h = ac.createGain(); h.gain.value = m === 1 ? 1 : .25; o.type = type; o.frequency.value = f * m; o.connect(h); h.connect(g); o.start(t); o.stop(t + len); }
  } catch (e) {}
}
const hz = n => 440 * Math.pow(2, (n - 69) / 12), ding = () => { note(hz(84), 0, .4, .12); note(hz(88), .08, .5, .12); };
function sound(p) { const m = { intro: [72, 76, 79, 84], act: [67, 72], answer: [76, 79], write: [76, 79], vote: [76, 79], reveal: [72, 71, 72, 74, 76], end: [72, 72, 79, 76, 79, 84] }[p]; if (m) m.forEach((n, i) => note(hz(n), i * .13, .6, .14)); }
const JINGLE = [[76, 1], [76, 1], [76, 2], [76, 1], [76, 1], [76, 2], [76, 1], [79, 1], [72, 1.5], [74, .5], [76, 4], [77, 1], [77, 1], [77, 1.5], [77, .5], [77, 1], [76, 1], [76, 1], [76, .5], [76, .5], [76, 1], [74, 1], [74, 1], [76, 1], [74, 2], [79, 2]];
const DECK = [[79, 1.5], [77, .5], [76, 1], [74, 1], [72, 1], [74, 1], [76, 1], [72, 1], [74, .5], [76, .5], [77, .5], [74, .5], [76, 1.5], [74, .5], [72, 1], [71, 1], [72, 2]];
let song = null, box = null, quietAt = Date.now();
// A music box: the melody, with a soft low note on each long beat. The whole tune is handed to the sound
// card in one go, so it keeps time even when the TV is busy.
function music(m) {
  if (m === song) return; song = m; clearTimeout(tune); if (box) { try { box.disconnect(); } catch (e) {} box = null; } if (!m) return;
  const loop = () => {
    let at = .1; for (const [n, b] of m) at += b * .3;
    if (!mute && !document.hidden && !resting()) try {
      ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume(); if (box) box.disconnect(); box = ac.createGain(); box.gain.value = duck; box.connect(ac.destination);
      let t = .1; for (const [n, b] of m) { note(hz(n), t, .9, .07, box); if (b >= 1) note(hz(n - 24), t, 1.2, .05, box); t += b * .3; }
    } catch (e) {}
    tune = setTimeout(loop, at * 1000 + 2500);
  }; loop();
}
// Nobody has joined for a while: stop the music, and let the TV's own screensaver come on
const resting = () => !!s && !s.players.some(p => p.on) && Date.now() - quietAt > 6e5;

const send = o => fetch('/do?' + room, { method: 'POST', body: JSON.stringify({ tv: true, ...o }) }).catch(() => {});
let sayT = 0, skipAt = 0;
const say = (t, ms) => { clearTimeout(sayT); $('msg').textContent = t; $('msg').style.display = t ? 'block' : 'none'; if (ms) sayT = setTimeout(() => say(''), ms); };
addEventListener('keydown', e => {
  if (!s) return; quietAt = Date.now(); const k = e.keyCode, m = PICK;
  if (k === 13 && !e.repeat) { // a round in progress needs OK twice, so a stray press can't skip it
    if (['act', 'answer', 'write', 'vote'].includes(s.phase) && Date.now() - skipAt > 4000) { skipAt = Date.now(); say('Still waiting for answers. Press OK again to skip.', 4000); }
    else { skipAt = 0; say(''); send({ a: s.phase === 'lobby' ? 'start' : 'next', ph: s.phase, ri: s.ri }); }
  }
  else if (k === 38) { say(''); speak(lastSaid); }
  else if ((k === 37 || k === 39) && s.phase === 'lobby') send({ a: 'choice', v: m[(m.indexOf(s.choice) + (k === 39 ? 1 : m.length - 1)) % m.length] });
  else if (k === 40) { mute = !mute; if (mute) { voice.pause(); if (box) box.disconnect(); } say(mute ? 'Sound off' : 'Sound on', 1500); }
  else if (k === 461 || k === 27) { if (Date.now() - leaving < 3000) { if (window.PalmSystem && PalmSystem.platformBack) PalmSystem.platformBack(); else window.close(); } else { leaving = Date.now(); say('Press Back again to leave the game', 3000); } }
  else return; e.preventDefault();
});
// Keep the TV awake: refuse the screensaver when webOS asks
let awakeLog = 'not asked';
try {
  const b = new PalmServiceBridge();
  b.onservicecallback = m => { awakeLog = m; try { const r = JSON.parse(m); if (r.timestamp) new PalmServiceBridge().call('luna://com.webos.service.tvpower/power/responseScreenSaverRequest', JSON.stringify({ clientName: 'hohohuh', ack: resting(), timestamp: r.timestamp })); } catch (e) {} };
  b.call('luna://com.webos.service.tvpower/power/registerScreenSaverRequest', JSON.stringify({ subscribe: true, clientName: 'hohohuh' }));
} catch (e) { awakeLog = 'no bridge: ' + e.message; }
// Over the internet each TV has its own room: a short code for the phones, and a key that only this TV knows
let room = '', es;
async function open() {
  if (!/^(\d+\.|localhost)/.test(location.hostname)) for (let i = 0; i < 9; i++) {
    let o = null; try { o = JSON.parse(localStorage.getItem('hhh.room')); } catch (e) {}
    if (!o) { const r = crypto.getRandomValues(new Uint8Array(21)), A = 'BCDFGHJKLMNPQRSTVWXZ'; o = { r: [...r.slice(0, 5)].map(x => A[x % 20]).join(''), k: [...r.slice(5)].map(x => x.toString(16)).join('') }; }
    room = 'r=' + o.r + '&k=' + o.k + '&';
    let a = null; try { a = await (await fetch('/claim?' + room, { method: 'POST' })).json(); } catch (e) {}
    if (a && a.ok) { try { localStorage.setItem('hhh.room', JSON.stringify(o)); } catch (e) {} break; }
    if (a) { try { localStorage.removeItem('hhh.room'); } catch (e) {} } else { say('Looking for the game…'); await new Promise(r => setTimeout(r, 3000)); i--; }
  }
  say(''); es = new EventSource('/events?' + room + 'tv=1'); es.onmessage = heard; keepUp(es, room, open); es.onerror = () => { say('Lost the game. Trying again…'); if (es.readyState === 2) setTimeout(open, 3000); };
}
const heard = e => { s = JSON.parse(e.data); if (s.players.some(p => p.on)) quietAt = Date.now(); if (s.left !== null) end = Date.now() + s.left; if ($('msg').textContent.startsWith('Lost')) say(''); draw(); };
open();
