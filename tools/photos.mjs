// Makes clean copies of the photos named in src/data/photos.txt.
// Reads the originals from Downloads (they stay there), crops or blurs what should not be seen,
// touches up the light a little, shrinks them, and saves them with every hidden detail (place, time, camera) removed.
// A photo with the collar or leash taken out lives in Downloads/jimmy-edited and is used instead of the original.
import { readFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const from = process.argv[2] || join(homedir(), 'Downloads'), to = 'src/photos';
// Measured on a photo 1800 wide. cut: rows removed from the top. right: where the right edge is cut. blur: [left, top, width, height].
const EDITS = {
  'duo-08': { right: 1590 },
  'dressed-13': { cut: 400 },
  'trips-06': { blur: [[100, 1065, 100, 50], [485, 1092, 90, 66], [1005, 1118, 115, 70]] },
  'snow-01': { blur: [[1485, 985, 115, 165]] },
  'trips-07': { blur: [[1620, 1280, 180, 85]] },
  'trips-03': { blur: [[355, 1040, 90, 80], [600, 1070, 40, 60], [710, 1090, 115, 135], [1525, 1075, 145, 150]] },
};
const source = id => {
  const [g, n] = id.split('-');
  return g === 'solo' ? `severus-photos/severus-${n}.jpg` : g === 'duo' ? `severus-photos/severus-and-jimmy-${n}.jpg` : `jimmy-photos/${id}.jpg`;
};
// Light touch-up: lift dark photos, open up flat ones, a little more color. Never strong enough to look edited.
const polish = async buf => {
  const { channels } = await sharp(buf).stats(), mean = channels[0].mean * .3 + channels[1].mean * .59 + channels[2].mean * .11;
  const v = [...await sharp(buf).resize(200, 200, { fit: 'fill' }).greyscale().toColourspace('b-w').raw().toBuffer()].sort((a, b) => a - b);
  const lo = Math.min(v[Math.floor(v.length * .005)], 14), hi = Math.max(v[Math.floor(v.length * .995)], 228), k = 1 + (255 / (hi - lo) - 1) * .7;
  const gamma = mean < 112 ? 1 + (112 - mean) / 260 : 1;
  const flat = await sharp(buf).linear(k, -lo * k * .7).png().toBuffer();
  return sharp(gamma > 1.02 ? await sharp(flat).gamma(1, gamma).png().toBuffer() : flat).modulate({ saturation: 1.07 }).sharpen({ sigma: .7, m1: .3, m2: 1.2 }).png().toBuffer();
};
const ids = readFileSync('src/data/photos.txt', 'utf8').split('\n').filter(l => l.trim() && l[0] !== '#').map(l => l.split('|')[0].trim());
mkdirSync(to, { recursive: true });
const one = async id => {
  const ready = join(from, 'jimmy-edited', `${id}.png`), done = existsSync(ready), file = done ? ready : join(from, source(id));
  if (!existsSync(file)) { if (!existsSync(`${to}/${id}.webp`)) throw new Error(`No original for ${id}: ${file}`); return 0 }
  let { data, info } = await sharp(file).autoOrient().toBuffer({ resolveWithObject: true });
  const e = done ? {} : EDITS[id] || {}, s = info.width / 1800, px = v => Math.round(v * s);
  if (e.blur) data = await sharp(data).composite(await Promise.all(e.blur.map(async ([l, t, w, h]) => {
    const left = px(l), top = px(t);
    return { left, top, input: await sharp(data).extract({ left, top, width: Math.min(px(w), info.width - left), height: Math.min(px(h), info.height - top) }).blur(14).toBuffer() };
  }))).toBuffer();
  let img = sharp(data);
  if (e.right) img = img.extract({ left: 0, top: 0, width: px(e.right), height: info.height });
  if (e.cut) img = img.extract({ left: 0, top: px(e.cut), width: info.width, height: info.height - px(e.cut) });
  const small = await img.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).png().toBuffer();
  await sharp(await polish(small)).webp({ quality: 84 }).toFile(`${to}/${id}.webp`);
  return 1;
};
let made = 0; const queue = [...ids];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) { const n = await one(queue.shift()); made += n } }));
const extra = readdirSync(to).filter(f => !ids.includes(f.replace('.webp', '')));
console.log(`${made} photos cleaned, ${ids.length} in the list.` + (extra.length ? ` Not in the list any more: ${extra.join(', ')}` : ''));
