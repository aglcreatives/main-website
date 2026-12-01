#!/usr/bin/env node
/**
 * Packaging-specific images (Wikimedia CC + Pexels/Unsplash). Not generic stock pools.
 * Run: node scripts/refresh-box-product-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'images', 'products', 'boxes');

const MANIFEST = [
  ...[
    'two-piece-rigid-box',
    'magnetic-closure',
    'hinged-lid',
    'book-style-rigid-box',
    'drawer-style-rigid-box',
    'shoulder-neck-rigid-box',
    'collapsible-rigid-box',
    'clamshell-rigid-box',
    'rigid-telescope',
    'rigid-custom-shape',
  ].map((slug) => ({ category: 'rigid-boxes', slug, categoryHero: slug === 'two-piece-rigid-box' })),
  ...[
    'straight-tuck-end-box',
    'reverse-tuck-end-box',
    'auto-lock-bottom-box',
    'snap-lock-bottom-box',
    'seal-end-box',
    'four-corner-box',
    'six-corner-box',
    'folding-carton-tray',
    'folding-carton-sleeve',
    'pillow-box',
    'window-box',
    'carrier-box',
    'display-carton',
  ].map((slug) => ({ category: 'folding-cartons', slug, categoryHero: slug === 'straight-tuck-end-box' })),
  ...[
    'roll-end-tuck-top',
    'roll-end-front-tuck',
    'self-locking-mailer',
    'mailer-die-cut',
    'corrugated-mailer-box',
    'rigid-mailer',
  ].map((slug) => ({ category: 'mailer-boxes', slug, categoryHero: slug === 'roll-end-tuck-top' })),
  ...[
    'regular-slotted-container',
    'half-slotted-container',
    'full-overlap-container',
    'full-flap-box',
    'one-piece-folder',
    'corrugated-mailer',
    'corrugated-telescope',
    'corrugated-tray',
    'corrugated-die-cut',
    'partition-box',
    'corrugated-display-box',
  ].map((slug) => ({ category: 'corrugated-boxes', slug, categoryHero: slug === 'regular-slotted-container' })),
];

const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const W = {
  falt01: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Faltbehaelter01.jpg/1280px-Faltbehaelter01.jpg',
  falt03: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Faltbehaelter03.jpg/1280px-Faltbehaelter03.jpg',
  klapp01: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Klappbehaelter01.jpg/1280px-Klappbehaelter01.jpg',
  klapp02: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Klappbehaelter02.jpg/1280px-Klappbehaelter02.jpg',
  klapp03: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Klappbehaelter03.jpg/1280px-Klappbehaelter03.jpg',
  nest06: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Nestbarer_Behaelter06.jpg/1280px-Nestbarer_Behaelter06.jpg',
  cardboardHistory:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Cardboard_Boxes_and_their_History.jpg/1280px-Cardboard_Boxes_and_their_History.jpg',
  corrugated: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Corrugated_Cardboard.JPG/1280px-Corrugated_Cardboard.JPG',
  flutesLabeled:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Cardboard_Main_Flutes_Labeled.jpg/1280px-Cardboard_Main_Flutes_Labeled.jpg',
  flutes: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Cardboard_Main_Flutes.jpg/1280px-Cardboard_Main_Flutes.jpg',
  unassembled:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Unassembled_banker%27s_boxes.JPG/1280px-Unassembled_banker%27s_boxes.JPG',
  wellpappe: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Wellpappe.png',
  doppel: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Doppelwellpappe.png',
  buchFlat: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Buchverpackung_flachliegend.jpg/1280px-Buchverpackung_flachliegend.jpg',
  buchClosed: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Buchverpackung_geschlossen.jpg',
  boxful: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Boxful-standard-box.jpg',
  brownGift:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Brown_gift_box_with_red_ribbon_and_bow.jpg/1280px-Brown_gift_box_with_red_ribbon_and_bow.jpg',
  chineseGift:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Chinese_Gift_Box_%282542216189%29.jpg/1280px-Chinese_Gift_Box_%282542216189%29.jpg',
  expOpen:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Explosion_Box_%28open%29.jpg/1280px-Explosion_Box_%28open%29.jpg',
  expClosed:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Explosion_Box_%28closed%29.jpg/1280px-Explosion_Box_%28closed%29.jpg',
  expPanels:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Explosion_Box_%28embellished_panels%29.jpg/1280px-Explosion_Box_%28embellished_panels%29.jpg',
  expMech:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Explosion_Box_%28mechanisms%29.jpg/1280px-Explosion_Box_%28mechanisms%29.jpg',
  versandturm: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Versandturm_voll.jpg/1280px-Versandturm_voll.jpg',
};

const pexelsOpenBox =
  'https://images.pexels.com/photos/6169020/pexels-photo-6169020.jpeg?auto=compress&cs=tinysrgb&w=1200';

const unsplash = (id) =>
  `https://images.unsplash.com/${id}?w=2400&q=88&auto=format&fit=crop`;

const pxWide = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;

/** @type {Record<string, string[]>} */
const REMOTE_IMAGE_SETS = {
  'two-piece-rigid-box': [
    pexels(17260157),
    pexels(4464887),
    pexels(4464817),
    pexels(4397912),
    pexels(5872188),
  ],
  'magnetic-closure': [
    pexels(4397912),
    pexels(28157686),
    pexels(16063553),
    pexels(5872188),
    pexels(14275716),
  ],
  'hinged-lid': [
    pexels(28157686),
    W.expOpen,
    pexels(4397912),
    pexels(16063553),
    pexels(5872188),
  ],
  'book-style-rigid-box': [W.buchClosed, W.buchFlat, pexels(28157686), pexels(4397912), pexels(16063553)],
  'drawer-style-rigid-box': [
    pexels(13741245),
    pexels(4464887),
    pexels(4464817),
    pexels(4397912),
    pexels(5872188),
  ],
  'shoulder-neck-rigid-box': [
    pexels(17260157),
    pexels(4464887),
    pexels(16063553),
    pexels(5872188),
    pexels(6204569),
  ],
  'collapsible-rigid-box': [W.klapp01, W.klapp02, W.nest06, W.klapp03, pexels(4397912)],
  'clamshell-rigid-box': [W.expClosed, W.expOpen, pexels(4397912), pexels(28157686), pexels(5872188)],
  'rigid-telescope': [
    pexels(17260157),
    pexels(4464887),
    pexels(4464817),
    pexels(16063553),
    pexels(5872188),
  ],
  'rigid-custom-shape': [
    W.expPanels,
    pexels(4397912),
    pexels(33428411),
    pexels(16063553),
    pexels(14275716),
  ],

  'straight-tuck-end-box': [
    pxWide(4464887),
    pxWide(5872188),
    pxWide(10445972),
    W.falt01,
    pxWide(4397912),
  ],
  'reverse-tuck-end-box': [
    W.klapp02,
    W.klapp03,
    pxWide(4464817),
    pxWide(5872188),
    W.falt03,
  ],
  'auto-lock-bottom-box': [
    W.klapp01,
    pxWide(4397912),
    pxWide(4464817),
    pxWide(5872188),
    W.falt01,
  ],
  'snap-lock-bottom-box': [
    W.klapp03,
    pxWide(10445972),
    W.klapp02,
    pxWide(4464887),
    W.nest06,
  ],
  'seal-end-box': [
    W.buchClosed,
    pxWide(5872188),
    pxWide(4464887),
    W.falt03,
    W.klapp01,
  ],
  'four-corner-box': [
    pxWide(10445972),
    W.klapp02,
    W.falt03,
    W.nest06,
    pxWide(5872188),
  ],
  'six-corner-box': [
    W.klapp03,
    W.falt03,
    W.nest06,
    W.klapp02,
    pxWide(10445972),
  ],
  'folding-carton-tray': [
    W.nest06,
    W.falt03,
    W.klapp02,
    pxWide(10445972),
    pxWide(17260157),
  ],
  'folding-carton-sleeve': [
    W.buchFlat,
    W.buchClosed,
    pxWide(5872188),
    pxWide(4464887),
    W.falt03,
  ],
  'pillow-box': [
    W.brownGift,
    W.chineseGift,
    pxWide(6204569),
    pxWide(4397912),
    pxWide(5872188),
  ],
  'window-box': [
    pxWide(4397912),
    pxWide(10445972),
    pxWide(4464887),
    W.falt01,
    pxWide(5872188),
  ],
  'carrier-box': [
    pxWide(1561145),
    pxWide(5532849),
    W.falt01,
    W.klapp02,
    pxWide(10445972),
  ],
  'display-carton': [
    pxWide(17260157),
    pxWide(10445972),
    pxWide(4464887),
    W.klapp01,
    W.nest06,
  ],

  'roll-end-tuck-top': [W.boxful, pexels(7464716), pexels(6348108), pexels(5883623), W.versandturm],
  'roll-end-front-tuck': [pexels(6348108), W.boxful, pexels(7464716), pexels(6169020), pexels(5883623)],
  'self-locking-mailer': [W.boxful, pexelsOpenBox, pexels(7464716), W.klapp03, pexels(6348108)],
  'mailer-die-cut': [pexels(6348108), W.boxful, pexels(7464716), pexels(5883623), pexels(6169020)],
  'corrugated-mailer-box': [W.boxful, pexels(7464716), pexels(6348108), W.corrugated, pexelsOpenBox],
  'rigid-mailer': [W.buchClosed, W.buchFlat, pexels(5883623), pexels(5872188), W.brownGift],

  'regular-slotted-container': [pexels(7464716), pexels(6169020), W.cardboardHistory, pexelsOpenBox, W.versandturm],
  'half-slotted-container': [pexelsOpenBox, W.nest06, pexels(7464716), W.cardboardHistory, pexels(5883623)],
  'full-overlap-container': [pexels(7464716), pexels(6169020), W.cardboardHistory, W.unassembled, pexels(5883623)],
  'full-flap-box': [pexels(7464716), W.cardboardHistory, pexels(6169020), pexelsOpenBox, W.unassembled],
  'one-piece-folder': [W.buchFlat, W.buchClosed, W.klapp01, pexelsOpenBox, W.falt03],
  'corrugated-mailer': [W.boxful, pexels(6348108), pexels(7464716), W.klapp03, pexelsOpenBox],
  'corrugated-telescope': [pexelsOpenBox, W.brownGift, pexels(7464716), W.cardboardHistory, pexels(6166570)],
  'corrugated-tray': [W.nest06, pexelsOpenBox, pexels(7464716), W.falt03, W.klapp02],
  'corrugated-die-cut': [pexels(6348108), W.boxful, W.klapp03, pexels(7464716), pexels(5883623)],
  'partition-box': [pexels(7464716), pexels(6169020), W.unassembled, pexelsOpenBox, W.versandturm],
  'corrugated-display-box': [W.falt03, W.nest06, pexels(5883623), pexels(7464716), W.klapp01],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const W_ORIGINAL = {
  falt01: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Faltbehaelter01.jpg',
  falt03: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Faltbehaelter03.jpg',
  klapp01: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Klappbehaelter01.jpg',
  klapp02: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Klappbehaelter02.jpg',
  klapp03: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Klappbehaelter03.jpg',
  nest06: 'https://upload.wikimedia.org/wikipedia/commons/2/26/Nestbarer_Behaelter06.jpg',
  buchFlat: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Buchverpackung_flachliegend.jpg',
  buchClosed: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Buchverpackung_geschlossen.jpg',
  brownGift:
    'https://upload.wikimedia.org/wikipedia/commons/8/8f/Brown_gift_box_with_red_ribbon_and_bow.jpg',
  chineseGift:
    'https://upload.wikimedia.org/wikipedia/commons/e/e4/Chinese_Gift_Box_%282542216189%29.jpg',
};

Object.assign(W, W_ORIGINAL);

async function download(url, dest) {
  await sleep(url.includes('wikimedia') ? 2500 : 500);
  const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'AGL-Website-Asset-Sync/1.0' } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
}

const onlyCategory = process.argv.find((arg) => arg.startsWith('--only='))?.split('=')[1];

for (const { category, slug, categoryHero } of MANIFEST) {
  if (onlyCategory && category !== onlyCategory) continue;
  const urls = REMOTE_IMAGE_SETS[slug];
  if (!urls?.length) {
    console.warn('Missing remote set for', slug);
    continue;
  }
  const dir = path.join(root, category, slug);
  for (let i = 0; i < 5; i++) {
    const name = i === 0 ? '01-primary.jpg' : `0${i + 1}.jpg`;
    try {
      await download(urls[i], path.join(dir, name));
      console.log('OK', slug, name);
    } catch (e) {
      console.error('FAIL', slug, name, e.message);
    }
  }
  if (categoryHero) {
    try {
      await download(urls[0], path.join(root, category, 'category-hero.jpg'));
      console.log('HERO', category);
    } catch (e) {
      console.error('HERO FAIL', category, e.message);
    }
  }
}

console.log('Done.');