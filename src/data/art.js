// The cartoons: Jimmy at the TV, dogs in side view (for the TV and for zoomies), and what is on each channel.
const INK = '#43203a', FUR = '#fffdfa', SHADE = '#ddd3cd', EAR = '#efe8e2', NOSE = '#4a2f2d';
const n = v => +v.toFixed(1);
// A curly shape: a ring of small circles around an ellipse
const curl = (cx, cy, rx, ry, r, fill = FUR, turn = 0) => {
  const count = Math.max(7, Math.round(Math.PI * (rx + ry) / (r * 1.25)));
  const dots = Array.from({ length: count }, (_, i) => { const a = i / count * 2 * Math.PI; return `<circle cx="${n(cx + rx * Math.cos(a))}" cy="${n(cy + ry * Math.sin(a))}" r="${n(r * (i % 2 ? 1 : .86))}"/>` }).join('');
  return `<g fill="${fill}"${turn ? ` transform="rotate(${turn} ${cx} ${cy})"` : ''}><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>${dots}</g>`;
};
const swirl = (x, y, s = 1) => `<path d="M${x} ${y}q${6 * s} ${-9 * s} ${12 * s} 0t${12 * s} 0" fill="none" stroke="${SHADE}" stroke-width="4" stroke-linecap="round"/>`;

// A long lock of hair, for ears and the feathery tail
const lock = (x, y, rx, ry, turn, fill = FUR) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`;
const plume = (x, y, s = 1) => { const c = (dx, dy, rx, ry, r, f) => curl(n(x + dx * s), n(y - dy * s), n(rx * s), n(ry * s), r * s, f); return c(22, 34, 19, 30, 12, SHADE) + c(4, 12, 9, 12, 9) + c(14, 40, 15, 20, 12) + c(22, 70, 16, 17, 12) + c(12, 92, 11, 8, 9) + `<path d="M${n(x + 6 * s)} ${n(y - 22 * s)}q${n(4 * s)} ${n(-24 * s)} ${n(14 * s)} ${n(-38 * s)}M${n(x + 20 * s)} ${n(y - 34 * s)}q${n(2 * s)} ${n(-22 * s)} ${n(10 * s)} ${n(-34 * s)}" fill="none" stroke="${SHADE}" stroke-width="${n(3.5 * s)}" stroke-linecap="round"/>` };

// Jimmy by the TV, drawn from his photos: round white dome, long white ears, big brown nose, open grin, feathery tail.
export const watcher = `<svg class="cartoon" viewBox="0 0 400 300" aria-hidden="true">
<ellipse class="rug" cx="205" cy="268" rx="190" ry="26" fill="#ee8a68"/><ellipse class="rug" cx="205" cy="268" rx="150" ry="17" fill="#f6a04d"/>
<g class="lie"><g class="wag">${plume(322, 214, 1)}</g>
 <g class="breath">${curl(238, 214, 86, 32, 15)}${swirl(214, 196, .8)}${swirl(250, 206, .8)}${swirl(226, 222, .8)}${swirl(278, 200, .8)}${swirl(192, 214, .8)}</g>
 ${curl(300, 234, 27, 20, 11)}${curl(262, 256, 28, 6, 8)}${swirl(292, 232, .8)}
 ${curl(136, 180, 24, 26, 12)}${curl(146, 216, 32, 32, 13)}${swirl(140, 220, .8)}${curl(100, 255, 38, 6, 8, SHADE)}${curl(124, 259, 44, 6, 9)}<path d="M80 258v7M89 260v7" stroke="${SHADE}" stroke-width="3" stroke-linecap="round"/></g>
<g class="leap"><g class="wag">${plume(292, 198, .95)}</g>
 ${curl(240, 236, 12, 28, 9, SHADE)}${curl(274, 230, 16, 32, 10)}${curl(228, 265, 14, 4, 7, SHADE)}${curl(262, 266, 16, 4, 8)}
 ${curl(222, 178, 74, 33, 15, FUR, 40)}${swirl(200, 158, .8)}${swirl(228, 176, .8)}${swirl(246, 200, .8)}${swirl(206, 186, .8)}
 <g class="paws">${curl(136, 212, 36, 8, 8, SHADE, 10)}${curl(138, 192, 38, 8, 9, FUR, -8)}</g></g>
<g class="face">
 ${curl(114, 166, 32, 9, 9, SHADE)}${curl(58, 130, 13, 28, 10, SHADE, 10)}${curl(62, 128, 12, 27, 10, EAR, 10)}${curl(168, 132, 13, 30, 10, SHADE, -10)}${curl(164, 130, 12, 29, 10, EAR, -10)}
 ${curl(112, 104, 42, 38, 13)}${curl(112, 72, 28, 10, 12)}${curl(112, 140, 34, 22, 9)}
 <path d="M62 116q-4 14 0 26M52 124q-2 10 1 18M163 118q5 14 1 28M173 126q3 10 0 20" fill="none" stroke="${SHADE}" stroke-width="3.500" stroke-linecap="round"/>
 ${swirl(94, 68, .8)}${swirl(116, 78, .7)}
 <g class="shut"><path d="M80 112q8 7 16 0M118 112q8 7 16 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M92 144q12 8 24 0" fill="none" stroke="${NOSE}" stroke-width="4" stroke-linecap="round"/></g>
 <g class="look"><ellipse cx="87" cy="110" rx="7" ry="7.500" fill="#2c1b1c"/><ellipse cx="126" cy="110" rx="7" ry="7.500" fill="#2c1b1c"/><circle cx="84.500" cy="108.500" r="2.300" fill="#fff"/><circle cx="123.500" cy="108.500" r="2.300" fill="#fff"/>${lock(87, 101, 11, 4.5, -8)}${lock(126, 101, 11, 4.5, 8)}</g>
 <g class="smile"><path d="M82 141q22 10 44 0-2 28-22 28t-22-28z" fill="#3b2024"/><path class="lick" d="M91 152q13-6 26 0 1 24-13 24t-13-24z" fill="#ea8f9b"/><path d="M104 153v13" stroke="#c96c7b" stroke-width="2.500" stroke-linecap="round"/></g>
 <g class="jaw"><path d="M78 140q26 10 52 0 0 44-26 44t-26-44z" fill="#3b2024"/><path d="M88 158q16-8 32 0 0 22-16 22t-16-22z" fill="#ea8f9b"/></g>
 ${lock(91, 138, 16, 9, -10)}${lock(117, 138, 16, 9, 10)}<path d="M104 131v8M104 139q-8 9-20 5M104 139q8 9 20 5" fill="none" stroke="${NOSE}" stroke-width="3" stroke-linecap="round"/>
 <path d="M89 122q0-10 15-10t15 10q0 12-15 13-15-1-15-13z" fill="${NOSE}"/><path d="M96 116q7-3 13-1" fill="none" stroke="#a98582" stroke-width="3.500" stroke-linecap="round"/><ellipse cx="98" cy="126" rx="3" ry="2.500" fill="#251314"/><ellipse cx="110" cy="126" rx="3" ry="2.500" fill="#251314"/></g>
<g class="zzz" fill="#fff" font-weight="700"><text x="104" y="136" font-size="28">z</text><text x="74" y="108" font-size="40">z</text><text x="102" y="66" font-size="52">Z</text></g>
</svg>`;

// Any dog, trotting to the right. len: body length. leg: leg length. ear: flop or point. curly: a doodle.
export const side = ({ fur = FUR, far = SHADE, len = 84, leg = 34, ear = 'flop', earFill = EAR, curly, spots, belly, tongue = true, ball } = {}) => {
  const x = 44, y = 92 - leg, h = 38, e = x + len, hx = e + 8, hy = y - 8, w = e + 62;
  const limb = (lx, c, fill) => `<rect class="${c}" x="${lx}" y="${y + h - 14}" width="14" height="${leg + 14}" rx="7" fill="${fill}"/>`;
  const tail = curly ? `<g transform="translate(${x * 2 + 8} 0) scale(-1 1)">${plume(x - 2, y + 14, .56)}</g>` : `<path d="M${x + 6} ${y + 10}q-22-6-24-30" fill="none" stroke="${fur}" stroke-width="10" stroke-linecap="round"/>`;
  const body = curly ? curl(x + len / 2, y + h / 2, len / 2 - 4, h / 2 - 5, 9) + swirl(x + 20, y + 14, .6) + swirl(x + 44, y + 22, .6) : `<rect x="${x}" y="${y}" width="${len}" height="${h}" rx="19" fill="${fur}"/>`;
  const head = curly ? curl(hx, hy - 3, 19, 18, 8) + curl(hx, hy - 20, 11, 4, 7) + curl(hx + 20, hy + 7, 11, 6, 6) : `<circle cx="${hx}" cy="${hy}" r="23" fill="${fur}"/><rect x="${hx}" y="${hy - 4}" width="37" height="20" rx="10" fill="${belly || fur}"/>`;
  const ears = curly ? curl(hx - 15, hy + 10, 6, 15, 7, SHADE) + curl(hx - 12, hy + 9, 5, 14, 7, earFill) : ear === 'point' ? `<path d="M${hx - 18} ${hy - 12}l2-28 20 14zM${hx + 1} ${hy - 20}l12-22 8 28z" fill="${earFill}"/>` : `<ellipse cx="${hx - 13}" cy="${hy + 6}" rx="10" ry="20" fill="${earFill}" transform="rotate(12 ${hx - 13} ${hy})"/>`;
  return `<svg class="trot" viewBox="-4 0 ${w + 8} 132" aria-hidden="true"><g class="tail">${tail}</g>${limb(x + 14, 'l2', far)}${limb(e - 20, 'l1', far)}${limb(x + 2, 'l1', fur)}${limb(e - 32, 'l2', fur)}<g class="bob">${body}${belly ? `<rect x="${x + 14}" y="${y + h - 14}" width="${len - 28}" height="14" rx="7" fill="${belly}"/>` : ''}${spots ? [[.25, 12, 7], [.5, 24, 6], [.7, 10, 8]].map(([a, b, r]) => `<circle cx="${n(x + len * a)}" cy="${y + b}" r="${r}" fill="${spots}"/>`).join('') : ''}${head}${tongue ? `<path d="M${hx + 15} ${hy + 13}q2 17 9 16t6-15z" fill="#ee8a8a"/>` : ''}${ears}<circle cx="${hx + 7}" cy="${hy - 3}" r="4" fill="${INK}"/><ellipse cx="${hx + (curly ? 31 : 36)}" cy="${hy + 1}" rx="${curly ? 7 : 6}" ry="${curly ? 6 : 5}" fill="${curly ? NOSE : INK}"/>${ball ? `<g class="fetched"><circle cx="${hx + 30}" cy="${hy + 17}" r="10" fill="#d8e35a"/><path d="M${hx + 22} ${hy + 12}q8 5 16 0" fill="none" stroke="#fff" stroke-width="2.500"/></g>` : ''}</g></svg>`;
};
export const CAST = [
  { say: 'A dog!', art: side({ fur: '#c9793f', far: '#9f5a2a', earFill: '#8d4c22', len: 86 }) },
  { say: 'A LONG dog!', art: side({ fur: '#8a4a2b', far: '#6d3820', earFill: '#5d2e19', len: 150, leg: 16 }) },
  { say: 'A SPOTTY dog!', art: side({ fur: '#ffffff', far: '#ddd3d6', earFill: INK, spots: INK, len: 92, leg: 40 }) },
  { say: 'A dog with NO LEGS!', art: side({ fur: '#f0a04b', far: '#c97c2c', earFill: '#f0a04b', belly: '#fff8ea', ear: 'point', len: 96, leg: 13 }) },
  { say: 'Wait. That one’s ME!', art: side({ curly: true }) },
];
export const runner = side({ curly: true, ball: true, tongue: false });

export const anchor = `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-400" width="1200" height="230" fill="#a8506a"/><g fill="#c4646a"><circle cx="86" cy="86" r="56"/><circle cx="330" cy="60" r="26"/></g><path d="M60 72a11 11 0 1 1 18-10l24 14a11 11 0 1 1 8 18 11 11 0 1 1-18 6L68 86a11 11 0 1 1-8-14z" fill="#ffdcab"/>
<path d="M150 230q0-62 54-62t54 62z" fill="#43203a"/><path d="M190 170h28l-14 26z" fill="#fff"/><path d="M200 184h8l5 34-9 10-9-10z" fill="#f6a04d"/>
<g class="nod"><path d="M160 92l4-40 32 22zM248 92l-4-40-32 22z" fill="#8d8494"/><path d="M168 78l2-14 12 9zM240 78l-2-14-12 9z" fill="#ee8a8a"/><ellipse cx="204" cy="112" rx="50" ry="44" fill="#a79eae"/><path d="M196 70v18M204 68v22M212 70v18" stroke="#8d8494" stroke-width="5" stroke-linecap="round"/><g class="blink"><ellipse cx="185" cy="108" rx="8" ry="10" fill="#d8e35a"/><ellipse cx="223" cy="108" rx="8" ry="10" fill="#d8e35a"/><rect x="183" y="99" width="4" height="18" rx="2" fill="${INK}"/><rect x="221" y="99" width="4" height="18" rx="2" fill="${INK}"/></g><path d="M198 122h12l-6 7z" fill="#ee8a8a"/><ellipse class="chat" cx="204" cy="138" rx="9" ry="6" fill="#6b2740"/><path d="M172 124l-34-5M172 131l-33 4M236 124l34-5M236 131l33 4" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g>
<path d="M96 206h216l14 24H82z" fill="#ffdcab"/><path d="M112 200l30-6 4 8-30 6z" fill="#fff"/></svg>`;

const FLAGS = ['#f6a04d', '#fff8ea', '#ee8a68', '#7fb7a6'];
export const bakery = `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-400" width="1200" height="230" fill="#cfe7df"/><path d="M-400 0H800v26q-25 26-50 0t-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0-50 0z" fill="#fff8ea"/>
<path d="M-20 44Q200 92 420 44" fill="none" stroke="#43203a" stroke-width="2.500"/>${Array.from({ length: 11 }, (_, i) => { const t = (i + .5) / 11, x = -20 + 440 * t, y = 44 + 96 * t * (1 - t); return `<path d="M${n(x - 13)} ${n(y - 1)}h26l-13 24z" fill="${FLAGS[i % 4]}"/>` }).join('')}
<rect x="-400" y="188" width="1200" height="42" fill="#b9764a"/><rect x="-400" y="182" width="1200" height="12" fill="#d7955f"/>
<g class="cake"><path d="M212 182h136v-34H212z" fill="#a5663d"/><path d="M230 148h100v-28H230z" fill="#c07f4f"/><path d="M212 148h136v6q-9 12-17 2t-17 2-17-2-17 2-17-2-17 2-17-2-17 0zM230 120h100v6q-8 12-17 2t-17 1-16-1-17 1-16-1-17-2z" fill="#fff8ea"/><path d="M258 104a9 9 0 1 1 6-14l32 0a9 9 0 1 1 8 14 9 9 0 1 1-8 12h-32a9 9 0 1 1-6-12z" fill="#fff" stroke="#e7cfa6" stroke-width="2"/><g fill="#8a4a2b"><circle cx="236" cy="172" r="5"/><circle cx="262" cy="170" r="5"/><circle cx="290" cy="173" r="5"/><circle cx="320" cy="170" r="5"/><circle cx="250" cy="140" r="4"/><circle cx="280" cy="142" r="4"/><circle cx="310" cy="140" r="4"/></g></g>
<g class="whisk"><path d="M126 22l-14 52" stroke="#43203a" stroke-width="8" stroke-linecap="round"/><path d="M112 72q-28 40-12 58 24 0 12-58zM112 72q2 40-12 58" fill="none" stroke="#7d6f7b" stroke-width="3.500"/></g>
<path d="M52 126h104q0 56-52 56t-52-56z" fill="#ee8a68"/><ellipse cx="104" cy="126" rx="52" ry="9" fill="#a5663d"/><g transform="translate(88 136) scale(.32)" fill="#fff8ea"><path d="M50 47c13 0 24 11 24 23 0 10-9 13-15 11-6-2-12-2-18 0-6 2-15-1-15-11 0-12 11-23 24-23z"/><ellipse cx="19" cy="44" rx="9" ry="12"/><ellipse cx="39" cy="25" rx="9" ry="13"/><ellipse cx="62" cy="25" rx="9" ry="13"/><ellipse cx="82" cy="44" rx="9" ry="12"/></g></svg>`;
export const park = `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect x="-400" width="1200" height="230" fill="#bfe3ec"/><circle cx="336" cy="44" r="24" fill="#fff1c9"/><path d="M-400 130q200-60 400-10t400-10 400 0v120H-400z" fill="#9cc987"/><g fill="#5f9a62"><circle cx="60" cy="98" r="32"/><circle cx="88" cy="112" r="24"/></g><path d="M62 120h10v34H62z" fill="#8a4a2b"/><path d="M-400 172H800v58H-400z" fill="#7cb56c"/></svg>`;
