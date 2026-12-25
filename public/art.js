// Eight characters, drawn in a 100x100 box. Shared by the TV and the phones.
const eyes = (a, b, y, c = '#2b0f1c') => `<circle cx="${a}" cy="${y}" r="5" fill="${c}"/><circle cx="${b}" cy="${y}" r="5" fill="${c}"/>`;
const smile = (y, c = '#2b0f1c') => `<path d="M38 ${y}q12 12 24 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
const hat = c => `<path d="M22 34C28 8 58 0 86 20c-10-2-14 2-10 14Z" fill="${c}"/><rect x="16" y="28" width="66" height="13" rx="6.5" fill="#fff"/><circle cx="86" cy="22" r="8" fill="#fff"/>`;
const AV = [
  ['Reindeer', '<g fill="none" stroke="#7a4a21" stroke-width="6" stroke-linecap="round"><path d="M32 32C24 24 22 14 24 4M25 18 12 12M68 32c8-8 10-18 8-28M75 18l13-6"/></g><path d="M20 46 4 38q4 18 18 18ZM80 46l16-8q-4 18-18 18Z" fill="#a9682f"/><ellipse cx="50" cy="62" rx="32" ry="36" fill="#c07d3e"/><ellipse cx="50" cy="78" rx="21" ry="17" fill="#e8b67c"/>' + eyes(38, 62, 52) + '<circle cx="50" cy="70" r="10" fill="#e8213b"/><circle cx="46" cy="66" r="3" fill="#fff"/>'],
  ['Snowman', '<circle cx="50" cy="60" r="37" fill="#fff"/><rect x="26" y="4" width="48" height="24" rx="4" fill="#2b0f1c"/><rect x="26" y="18" width="48" height="8" fill="#e8213b"/><rect x="14" y="25" width="72" height="8" rx="4" fill="#2b0f1c"/>' + eyes(38, 62, 52) + '<path d="M48 58 86 66 48 70Z" fill="#ff8a1f"/><g fill="#2b0f1c"><circle cx="34" cy="76" r="3"/><circle cx="44" cy="82" r="3"/><circle cx="56" cy="82" r="3"/></g>'],
  ['Penguin', '<ellipse cx="50" cy="58" rx="37" ry="40" fill="#22304f"/><path d="M50 40c-28-14-34 50 0 52 34-2 28-66 0-52Z" fill="#fff"/>' + eyes(39, 61, 54) + '<path d="M40 64h20L50 76Z" fill="#ff8a1f"/><path d="M12 52a38 38 0 0 1 76 0" fill="none" stroke="#e8213b" stroke-width="6"/><circle cx="12" cy="56" r="10" fill="#e8213b"/><circle cx="88" cy="56" r="10" fill="#e8213b"/>'],
  ['Gingerbread', '<circle cx="50" cy="54" r="40" fill="#b86b2c"/><path d="M18 42q8-10 16 0t16 0 16 0 16 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' + eyes(37, 63, 56, '#fff') + smile(68, '#fff') + '<circle cx="24" cy="68" r="6" fill="#ff7aa2"/><circle cx="76" cy="68" r="6" fill="#ff7aa2"/>'],
  ['Elf', '<path d="M22 54 0 44q4 22 24 24ZM78 54l22-10q-4 22-24 24Z" fill="#f3b88d"/><circle cx="50" cy="60" r="33" fill="#ffcfa6"/>' + hat('#12a15a') + eyes(38, 62, 58) + smile(72) + '<circle cx="50" cy="66" r="4" fill="#f09a72"/>'],
  ['Polar bear', '<circle cx="22" cy="28" r="13" fill="#d9ecf7"/><circle cx="78" cy="28" r="13" fill="#d9ecf7"/><circle cx="50" cy="54" r="39" fill="#f3fbff"/><ellipse cx="50" cy="70" rx="20" ry="15" fill="#d9ecf7"/>' + eyes(35, 65, 50) + '<ellipse cx="50" cy="63" rx="8" ry="6" fill="#2b0f1c"/>' + smile(74) + '<path d="M16 88q34 18 68 0v10H16Z" fill="#1b7fd6"/>'],
  ['Santa', '<circle cx="50" cy="54" r="32" fill="#ffcfa6"/><path d="M16 50c0 60 68 60 68 0-10 14-20 12-34 12S26 64 16 50Z" fill="#fff"/>' + hat('#e8213b') + eyes(38, 62, 50) + '<circle cx="50" cy="58" r="6" fill="#f0805f"/><path d="M42 74q8 8 16 0" fill="#e8213b"/>'],
  ['Tree', '<rect x="42" y="84" width="16" height="14" fill="#7a4a21"/><path d="M50 4 76 38H66l22 28H76l16 22H8l16-22H12l22-28H24Z" fill="#12a15a"/><path d="m50 0 4 8 9 1-6 6 1 9-8-4-8 4 1-9-6-6 9-1Z" fill="#ffc93c"/>' + eyes(40, 60, 56) + smile(68) + '<circle cx="26" cy="78" r="5" fill="#e8213b"/><circle cx="76" cy="78" r="5" fill="#ffc93c"/>']
];
// Each puppet is a strip of eight photographs, 100 wide each, shown through a 100x100 window. The TV steps through them.
const face = (i, s = '') => `<svg class="av ${s}" viewBox="0 0 100 100" aria-hidden="true"><image class="pup" href="pup/${i % AV.length}.webp" width="800" height="100"/></svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const MODE = {
  full: ['The full stocking', 'A bit of everything. About 20 minutes.'],
  hear: ['Heard it on the sleigh', 'A text message arrives. Everyone picks what it means to THEM. Then we see how differently we read it.'],
  say: ['Say it with jingle', 'One player gets a little story and a feeling. They say one sentence, and let the feeling show. Everyone else guesses what is going on.'],
  flat: ['Robot Santa', 'An experiment. One player gets a little story and really feels it inside. Then they try to hide the feeling: flat voice, blank face. What do the rest of us pick up?'],
  fix: ['Re-gift that sentence', 'Something came out wrong. Rewrite it so it is clear and direct, with no dig and no talking down. Unhappy is allowed!'],
  ask: ['Hold your reindeer', 'Someone says something you could take badly. Instead of snapping back, write a question that checks what they meant.'],
  phrase: ['Our family phrase', 'Last one. Pick the question you would be happy to be asked, when someone is not sure how you meant something.'],
  when: ['Now or later?', 'A tricky moment appears. Would you say something right now, after ten minutes, or on a calm day? Then we see how differently we time things.']
};
const PICK = ['full', 'hear', 'say', 'flat', 'fix', 'ask', 'when']; // games the host can choose

// On Cloudflare, an open connection can stay on the old copy of a room after an update, while new ones go to the new
// copy. So each screen asks now and then which copy is current, and connects again if it is on another one.
function keepUp(es, room, again) {
  let boot = ''; es.addEventListener('boot', e => { boot = e.data; });
  const t = setInterval(async () => {
    if (es.readyState === 2) return clearInterval(t); if (!boot || document.hidden) return;
    try { const r = await fetch('/boot?' + room), b = r.ok && await r.text(); if (b && b !== boot && es.readyState !== 2) { clearInterval(t); es.close(); again(); } } catch (e) {}
  }, 15000);
}
