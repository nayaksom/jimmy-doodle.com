import names from '../data/names.json';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const press = (all, on) => all.forEach(b => b.setAttribute('aria-pressed', b === on));

const pick = l => l[Math.floor(Math.random() * l.length)], hero = $('.hero'), note = $('#boops');

/* Hearts, and a small cartoon Jimmy who runs across the beach */
const heart = (x, y) => { if (still.matches) return; const h = document.createElement('i'); h.className = 'heart'; h.textContent = '♥'; h.style.cssText = `left:${x}px;top:${y}px;--x:${Math.round(Math.random() * 60 - 30)}px`; document.body.append(h); setTimeout(() => h.remove(), 1400) };
const runner = $('#runner'); let running = false;
const lap = (back, ms) => { const w = hero.clientWidth + 40, r = runner.clientWidth + 40, f = back ? 'scaleX(-1)' : ''; return runner.animate([{ transform: `translateX(${back ? w : -r}px) ${f}` }, { transform: `translateX(${back ? -r : w}px) ${f}` }], { duration: ms, easing: 'linear', fill: 'both' }).finished };
const run = async (laps, ms) => { running = true; runner.hidden = false; for (const back of laps) { runner.classList.toggle('has', back === 2); await lap(back, ms) } runner.hidden = true; running = false };

/* Nose boops, counted on this phone only. Every tenth one sets him off. */
let boops = 0;
try { boops = +localStorage.getItem('boops') || 0 } catch {}
const tell = () => { if (boops) note.textContent = boops === 1 ? '1 boop. Again.' : boops % 10 ? `${boops} boops. I’m keeping count.` : `${boops} boops! ZOOMIES!` };
if (boops) note.textContent = `${boops} ${boops === 1 ? 'boop' : 'boops'} so far. Don’t stop now.`;
const wobble = (deg = -2) => { if (!still.matches) $('.dog picture').animate([{ transform: 'none' }, { transform: `rotate(${deg}deg) scale(.985)` }, { transform: 'none' }], { duration: 420, easing: 'ease-out' }) };
$('#boop').onclick = () => {
  boops++; tell(); wobble(); try { localStorage.setItem('boops', boops) } catch {}
  if (document.body.classList.contains('bday')) confetti(26);
  if (boops % 10 === 0 && !running && !still.matches) run([0, 1, 0, 1], 1100);
};

/* Pats and belly rubs, by where you touch him */
const PATS = {
  head: ['Head pat. Accepted.', 'Mind the hair. Actually, don’t.', 'Yes. There. Behind the ear.'],
  belly: ['Belly rub. My leg is moving by itself.', 'That’s the spot. Never leave.', 'You’re hired.'],
  low: ['That’s my paw. We can shake on it.', 'You found my tail. I’d been chasing that.'],
};
const him = $('.dog picture'); let rub = 0, lx = 0, ly = 0;
const zone = e => { const b = him.getBoundingClientRect(), y = (e.clientY - b.top) / b.height; return y < .42 ? 'head' : y < .78 ? 'belly' : 'low' };
him.onclick = e => { note.textContent = pick(PATS[zone(e)].filter(l => l !== note.textContent)); wobble(e.offsetX % 2 ? 1.5 : -1.5); for (let i = 0; i < 3; i++) setTimeout(heart, i * 110, e.pageX + i * 14 - 14, e.pageY) };
him.onpointermove = e => { rub += Math.min(60, Math.hypot(e.clientX - lx, e.clientY - ly)); lx = e.clientX; ly = e.clientY; if (rub > 420) { rub = 0; heart(e.pageX, e.pageY) } };

/* Fetch */
const ball = $('#ball'); let fetched = 0;
const FETCH = ['Got it. Again.', 'Again. Again. Again.', 'I brought it back. Mostly dry.', 'You throw, I run. Great system.'];
ball.onclick = async () => {
  if (running) return;
  if (still.matches) { note.textContent = FETCH[fetched++ % FETCH.length]; return }
  running = true; const w = hero.clientWidth - ball.offsetLeft + 60;
  await ball.animate([{ transform: 'none' }, { transform: `translate(${w * .5}px,-220px) rotate(300deg)`, easing: 'ease-in' }, { transform: `translate(${w}px,-10px) rotate(700deg)` }], { duration: 800, easing: 'ease-out' }).finished;
  ball.style.visibility = 'hidden'; await run([0, 2], 1500); ball.style.visibility = ''; note.textContent = FETCH[fetched++ % FETCH.length];
};

/* The name wheel: spin it, or tap a name on it */
const step = 360 / names.length, disc = $('#disc');
let cur = 3 % names.length, turn = -cur * step, wait;
const say = () => { $('#who').textContent = names[cur].name; $('#why').textContent = names[cur].story; };
const go = (i, laps, ms) => {
  cur = i; turn += (((-i * step - turn) % 360) + 360) % 360 - 360 * laps;
  disc.style.transitionDuration = `${ms}ms`; disc.style.transform = `rotate(${turn}deg)`; clearTimeout(wait); wait = setTimeout(say, still.matches ? 0 : ms * .95);
};
disc.style.transition = 'none'; disc.style.transform = `rotate(${turn}deg)`; disc.getBoundingClientRect(); disc.style.transition = ''; say();
$('#spin').onclick = () => go(pick(names.map((n, i) => i).filter(i => i !== cur)), 4, 2400);
const tap = e => { const g = e.target.closest('[data-i]'); if (g) { go(+g.dataset.i, 1, 900); clearTimeout(wait); say() } };
disc.onclick = tap; disc.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(e) } };

/* Photos: a film strip, by group */
const reel = $('#reel'), shots = $$('#reel figure'), groups = $$('#groups button');
let group = '';
const chosen = () => shots.filter(f => !group || f.dataset.group.split(' ').includes(group));
groups.forEach(b => b.onclick = () => { group = b.dataset.group; press(groups, b); const c = chosen(); shots.forEach(f => f.hidden = !c.includes(f)); reel.scrollLeft = 0 });
const slide = d => reel.scrollBy({ left: d * reel.clientWidth * .8, behavior: still.matches ? 'auto' : 'smooth' });
$('#back').onclick = () => slide(-1); $('#on').onclick = () => slide(1);

/* One photo, large */
const big = $('#big'), pic = $('#big img');
let at = 0, from;
const show = i => {
  const c = chosen(); at = (i + c.length) % c.length;
  const a = c[at].querySelector('a'); pic.src = a.href; pic.alt = a.querySelector('img').alt; $('#line').textContent = a.dataset.say; $('#where').textContent = `${at + 1} of ${c.length}`;
  new Image().src = c[(at + 1) % c.length].querySelector('a').href;
};
reel.onclick = e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); from = a; show(chosen().indexOf(a.closest('figure'))); big.showModal() };
$('#prev').onclick = () => show(at - 1); $('#next').onclick = () => show(at + 1); $('#close').onclick = () => big.close();
big.onclick = e => { if (e.target === big) big.close() };
big.onclose = () => { pic.removeAttribute('src'); from?.focus({ preventScroll: true }) };
big.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1) };
let x0 = null;
big.addEventListener('touchstart', e => x0 = e.touches.length === 1 ? e.touches[0].clientX : null, { passive: true });
big.addEventListener('touchend', e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); x0 = null });

/* His age today, in years, months and days */
const now = new Date(), born = new Date(2022, 0, 11), many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
let months = (now.getFullYear() - 2022) * 12 + now.getMonth(); if (now.getDate() < 11) months--;
const last = new Date(2022, months, 11), days = Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - last) / 864e5), years = Math.floor(months / 12);
const parts = [many(years, 'year'), months % 12 && many(months % 12, 'month'), days && many(days, 'day')].filter(Boolean);
if (now >= born) $('#age').textContent = parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts.at(-1) : parts[0];

/* TV bark patrol. The show changes every few seconds, or when you press the channel again. */
const tv = $('#tv'), shows = $$('#shows button'), stars = $$('.star'), LINES = {
  news: ['BREAKING: Mail carrier returns. That’s six days in a row.', 'Squirrel still in tree. Experts say “maybe later.”', 'Local dog asks to go out. Then in. Then out.', 'Ball found under couch after three years. Family overjoyed.', 'Vacuum seen leaving closet. Residents told to bark.', 'Weather: 100% chance of walkies.'],
  bake: ['Round one: pup-cakes. The judges ate the plates.', 'Technical challenge: one beef biscuit. There is no beef left.', 'He says it’s sourdough. She says it’s just an angry dog.', 'Showstopper: a two-tier kibble cake with bone icing.', 'Oh no. A soggy bottom. He sat in the water bowl.', 'No handshake today. But he did give paw.'],
  dog: stars.map(s => s.dataset.say),
}, MOOD = { news: [4, 'Bark level: asleep. Wake me if there’s a squirrel.'], bake: [48, 'Bark level: tail only. Keep the cake. I like the whisk.'], dog: [100, 'WOOF. WOOF. There is a DOG in the TV.'] };
const seen = { news: 0, bake: 0, dog: 0 }; let clock, near = false;
const air = () => { const ch = tv.dataset.on; if (ch === 'off') return; const i = seen[ch]++ % LINES[ch].length; $('#cap').textContent = LINES[ch][i]; if (ch === 'dog') stars.forEach((s, k) => s.hidden = k !== i) };
const roll = () => { clearInterval(clock); if (near && !still.matches && tv.dataset.on !== 'off') clock = setInterval(air, 4200) };
shows.forEach(b => b.onclick = () => { const ch = tv.dataset.on = b.dataset.show; press(shows, b); $('#level').style.width = MOOD[ch][0] + '%'; $('#bark').textContent = MOOD[ch][1]; stars.forEach(s => s.hidden = true); void tv.offsetWidth; air(); roll() });
new IntersectionObserver(e => { near = e[0].isIntersecting; roll() }).observe(tv);

/* Howl at the moon */
const HOWLS = ['Awoooo!', 'Awooooooooo!', 'The neighbors love this.', 'One more. AWOOOO!']; let howls = 0, hush;
$('#moon').onclick = () => { $('#howl').textContent = HOWLS[howls++ % HOWLS.length]; const s = $('.night'); s.classList.add('sing'); clearTimeout(hush); hush = setTimeout(() => { s.classList.remove('sing'); $('#howl').textContent = '' }, 2600); if (!still.matches) $('#moon svg').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg) scale(1.1)' }, { transform: 'rotate(10deg) scale(1.1)' }, { transform: 'none' }], { duration: 900 }) };

/* A paw print where you tap, and a trail of them where you drag */
const PAW = '<svg viewBox="0 0 100 100" aria-hidden="true">' + $('.up svg').innerHTML + '</svg>';
const stamp = (x, y, r) => { const p = document.createElement('i'); p.className = 'print'; p.innerHTML = PAW; p.style.cssText = `left:${x}px;top:${y}px;--r:${Math.round(r)}deg`; document.body.append(p); setTimeout(() => p.remove(), 1600) };
document.addEventListener('click', e => { if (still.matches || !e.clientX || e.target.closest('dialog,.dog')) return; stamp(e.pageX, e.pageY, Math.random() * 60 - 30) });
let trail = null, foot = 1;
const walk = (x, y) => {
  if (!trail) { trail = [x, y]; return }
  const dx = x - trail[0], dy = y - trail[1], d = Math.hypot(dx, dy); if (d < 46) return;
  foot = -foot; stamp(x - dy / d * 13 * foot, y + dx / d * 13 * foot, Math.atan2(dx, -dy) * 180 / Math.PI); trail = [x, y];
};
const skip = e => still.matches || e.target.closest?.('dialog,.dog,.reel');
// A mouse drag that starts on words selects them as usual; one that starts anywhere else leaves paws.
let paws = false;
document.addEventListener('pointerdown', e => { paws = e.pointerType === 'mouse' && !skip(e) && !e.target.closest('h1,h2,h3,p,a,button,table,.wheel'); document.body.classList.toggle('drag', paws) });
document.addEventListener('pointermove', e => { if (paws && e.buttons === 1) walk(e.pageX, e.pageY) });
document.addEventListener('touchmove', e => { if (e.touches.length === 1 && !skip(e)) walk(e.touches[0].pageX, e.touches[0].pageY) }, { passive: true });
['pointerup', 'touchend', 'touchcancel'].forEach(n => document.addEventListener(n, () => { trail = null; paws = false; document.body.classList.remove('drag') }));

/* The dots on the right: fill the one for the part in the middle of the screen */
const dots = $$('#dots a'), spots = dots.map(a => $(a.hash));
const where = () => {
  const mid = innerHeight / 2, end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const at = end ? spots.length - 1 : Math.max(0, spots.findLastIndex(p => p.getBoundingClientRect().top <= mid));
  dots.forEach((a, i) => i === at ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  $('#dots').style.color = getComputedStyle(spots[at]).color; // same colour as the words there
};
['scroll', 'resize'].forEach(n => addEventListener(n, where, { passive: true })); where();

/* The tab misses you too */
const title = document.title; document.addEventListener('visibilitychange', () => document.title = document.hidden ? 'Come back! I have a ball' : title);

/* Birthday month: from 15 days before January 11 to 15 days after. Add #birthday to the address to see the day itself. */
const TINT = ['#ee8a68', '#fff1dc', '#733152'];
const flakes = (cls, count, make) => {
  const c = document.createElement('div'); c.className = 'confetti ' + cls; c.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < count; i++) { const b = document.createElement('i'); b.style.cssText = `background:${TINT[i % TINT.length]};--x:${Math.round(Math.random() * 160 - 80)}px;` + make(i); c.append(b) }
  return c;
};
// Falls all through birthday month, behind Jimmy and the words. People who asked for less movement get it lying still.
const fall = () => hero.querySelector('.in').before(flakes(still.matches ? 'calm' : 'steady', 70, i => { const t = 6 + Math.random() * 5; return `left:${(i * 61.8 + Math.random() * 6) % 100}%;top:${still.matches ? Math.random() * 56 : -4}%;--t:${t.toFixed(2)}s;--d:${(-Math.random() * t).toFixed(2)}s` }));
function confetti(count) {
  if (still.matches) return;
  const c = flakes('', count, () => `left:${Math.random() * 100}%;--d:${(Math.random() * .4).toFixed(2)}s;--t:${(2 + Math.random()).toFixed(2)}s`);
  hero.append(c); setTimeout(() => c.remove(), 3800);
}
const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const party = location.hash === '#birthday' ? { off: 0, age: now.getFullYear() - 2022 + (now.getMonth() > 5) } : [0, 1].map(k => now.getFullYear() + k).map(y => ({ off: Math.round((today - new Date(y, 0, 11)) / 864e5), age: y - 2022 })).find(p => Math.abs(p.off) <= 15);
if (party) {
  const { off, age } = party;
  document.body.classList.add('bday'); $('#hat').removeAttribute('hidden');
  if (!off) $('.hero h1').textContent = 'It’s my birthday';
  $('#extra').textContent = !off ? `I’m ${age} today. To the dog park!` : off < -1 ? `${-off} days until I’m ${age}. I’ve told everyone.` : off === -1 ? `Tomorrow I’m ${age}. I can’t sleep. I can.` : `I turned ${age} ${many(off, 'day')} ago. Still partying.`;
  fall();
}
