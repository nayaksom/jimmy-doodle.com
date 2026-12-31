import list from './photos.txt?raw';

const files = import.meta.glob('../photos/*.webp', { eager: true, import: 'default' });
export const GROUPS = { beach: 'Beach', xmas: 'Christmas', outdoors: 'Camping and trails', trips: 'Road trips', snow: 'Snow days', sleepy: 'Sleeping', dressed: 'Birthdays and costumes', home: 'At home', duo: 'With Severus' };
const all = list.split('\n').filter(l => l.trim() && l[0] !== '#').map(l => {
  const [id, alt, say, more = ''] = l.split('|').map(s => s.trim()), img = files[`../photos/${id}.webp`];
  if (!img) throw new Error(`No clean copy of ${id}. Run: npm run photos`);
  const group = id.startsWith('solo') ? 'duo' : id.split('-')[0];
  return { id, alt, say, img, group, groups: [group, ...Object.keys(GROUPS).filter(g => more.split(' ').includes(g))].join(' '), at: more.match(/\d+%/)?.[0] };
});
// The first photo of Severus alone goes on his card. The rest join the gallery, one group after another so it never looks samey.
export const severus = all.find(p => p.id.startsWith('solo-'));
const piles = Object.keys(GROUPS).map(g => all.filter(p => p.group === g && p !== severus)), longest = Math.max(...piles.map(p => p.length));
export const photos = Array.from({ length: longest }, (_, i) => piles.map(p => p[i]).filter(Boolean)).flat();
