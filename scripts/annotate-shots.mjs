// Annotate raw browser screenshots into step-by-step guide images.
// Usage: node scripts/annotate-shots.mjs <raw-dir>
// Raw files stay outside the repo (they show the signed-in account); only annotated output is saved.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const RAW = process.argv[2];
if (!RAW) { console.error('usage: node scripts/annotate-shots.mjs <raw-dir>'); process.exit(1); }
const OUT = 'src/assets/img/blog/shots';
const S = 2; // upscale factor so marks stay crisp

const FOREST = '#15370D', GOLD = '#E5CD82', RED = '#C2410C', CREAM = '#FFF2B4';

// Coordinates are in raw screenshot pixels. crop: [x, y, w, h]. Marks are relative to the raw image.
const SHOTS = {
  'maps-pack-serp': {
    src: 'serp-3pack.jpg', crop: [55, 100, 705, 384],
    blur: [[72, 166, 135, 18], [72, 259, 160, 18], [72, 352, 140, 18], [133, 208, 70, 15], [133, 301, 70, 15], [133, 394, 70, 15]],
    boxes: [[64, 158, 336, 282, 1, 'The map pack: only 3 spots', 'b'], [408, 165, 345, 314, 2, 'Ranked by distance, relevance, prominence']],
  },
  'keywords-autocomplete': {
    src: 'autocomplete.jpg', crop: [185, 236, 430, 238],
    blur: [[213, 271, 140, 17], [213, 311, 150, 17]],
    checks: [[299, 'ok'], [338, 'no'], [358, 'no'], [379, 'no'], [399, 'no'], [419, 'no'], [438, 'ok'], [458, 'ok']],
    checkX: 590,
    legend: [[230, 'Ready to call', 'ok'], [262, 'Will never call', 'no']],
  },
  'gbp-category': {
    src: 'hawk-profile.jpg', crop: [10, 322, 502, 120],
    boxes: [[34, 397, 128, 24, 1, 'Primary category']],
    
  },
  'profile-call-checks': {
    src: 'hawk-profile.jpg', crop: [10, 322, 502, 508],
    boxes: [[34, 370, 175, 52, 1, 'Rating + category'], [34, 692, 240, 36, 2, 'Open 24 hours'], [34, 790, 200, 36, 3, 'One tap to call']],
  },
  'gbp-photos': {
    src: 'hawk-photos.jpg', crop: [10, 140, 502, 555],
    boxes: [[40, 194, 438, 142, 1, 'Owner post with a "Call now" button'], [186, 426, 142, 186, 2, 'Photos the owner uploaded', 'a'], [140, 632, 238, 50, 3, 'Add new photos every week']],
  },
  'reviews-snippet': {
    src: 'hawk-knowledge.jpg', crop: [0, 668, 780, 165],
    boxes: [[16, 704, 296, 22, 1, '4.9 stars, 130 reviews'], [16, 784, 470, 46, 2, 'Google quotes reviews that say "tow"']],
  },
  'service-area-help': {
    src: 'help-service-area.jpg', crop: [20, 380, 760, 250],
    boxes: [[46, 480, 690, 92, 1, ''], [48, 580, 242, 48, 2, '']],
  },
  'suspended-help': {
    src: 'help-suspended.jpg', crop: [20, 380, 760, 152],
    boxes: [[46, 442, 690, 84, 1, '']],
  },
};

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const badge = (cx, cy, n) => `<g><circle cx="${cx}" cy="${cy}" r="19" fill="${GOLD}" stroke="${FOREST}" stroke-width="3"/><text x="${cx}" y="${cy + 7}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="20" fill="${FOREST}">${n}</text></g>`;
const tw = (t) => t.length * 11.4 + 30;
const label = (x, y, text, color = FOREST, fg = CREAM) => {
  const w = tw(text);
  return `<g><rect x="${x}" y="${y}" width="${w}" height="36" rx="18" fill="${color}"/><text x="${x + 15}" y="${y + 24}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="20" fill="${fg}">${esc(text)}</text></g>`;
};

async function run(name, cfg) {
  const [cx, cy, cw, ch] = cfg.crop;
  const W = cw * S, H = ch * S;
  const tx = (x) => (x - cx) * S, ty = (y) => (y - cy) * S;
  let base = await sharp(path.join(RAW, cfg.src)).extract({ left: cx, top: cy, width: cw, height: ch }).resize(W, H, { kernel: 'lanczos3' }).png().toBuffer();

  const layers = [];
  for (const [x, y, w, h] of cfg.blur ?? []) {
    const r = { left: Math.max(0, tx(x)), top: Math.max(0, ty(y)), width: w * S, height: h * S };
    if (r.left + r.width > W || r.top + r.height > H) continue;
    const patch = await sharp(base).extract(r).blur(9).toBuffer();
    layers.push({ input: patch, left: r.left, top: r.top });
  }
  if (layers.length) base = await sharp(base).composite(layers).png().toBuffer();

  let svg = '';
  const fitX = (x, text) => Math.min(Math.max(8, x), W - tw(text) - 8);
  for (const [x, y, w, h, n, text, pos] of cfg.boxes ?? []) {
    const X = tx(x), Y = ty(y);
    svg += `<rect x="${X}" y="${Y}" width="${w * S}" height="${h * S}" rx="10" fill="none" stroke="${FOREST}" stroke-width="4"/>`;
    svg += `<rect x="${X - 3}" y="${Y - 3}" width="${w * S + 6}" height="${h * S + 6}" rx="12" fill="none" stroke="${GOLD}" stroke-width="2" opacity=".9"/>`;
    svg += badge(X, Y, n);
    const right = X + w * S + 16;
    if (!text) continue;
    if (pos === 'b') svg += label(fitX(X + 26, text), Y + h * S + 10, text);
    else if (pos === 'a') svg += label(fitX(X + 26, text), Math.max(6, Y - 46), text);
    else if (right + tw(text) < W) svg += label(right, Y + (h * S) / 2 - 18, text);
    else {
      const below = Y + h * S + 10, above = Y - 46;
      svg += label(fitX(X + 26, text), below + 38 < H ? below : Math.max(6, above), text);
    }
  }
  for (const [x, y, w, h, n, text] of cfg.soft ?? []) {
    const X = tx(x), Y = ty(y);
    svg += `<rect x="${X}" y="${Y}" width="${w * S}" height="${h * S}" rx="10" fill="none" stroke="${FOREST}" stroke-width="3" stroke-dasharray="10 7"/>`;
    svg += badge(X + w * S, Y, n);
    svg += label(fitX(X + w * S + 28, text), Y + (h * S) / 2 - 18, text);
  }
  for (const [x, y, n, text] of cfg.pills ?? []) {
    svg += badge(tx(x), ty(y), n);
    svg += label(fitX(tx(x) + 26, text), ty(y) - 18, text);
  }
  for (const [y, kind] of cfg.checks ?? []) {
    const X = tx(cfg.checkX), Y = ty(y);
    const ok = kind === 'ok';
    svg += `<rect x="${tx(cx + 4)}" y="${Y - 17}" width="${W - 16}" height="34" rx="8" fill="${ok ? '#2E7D32' : RED}" opacity=".08"/>`;
    svg += `<circle cx="${X}" cy="${Y}" r="15" fill="${ok ? FOREST : RED}"/>`;
    svg += ok
      ? `<path d="M${X - 7} ${Y} l5 5 l9 -10" stroke="${CREAM}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<path d="M${X - 6} ${Y - 6} l12 12 M${X + 6} ${Y - 6} l-12 12" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  for (const [lx, text, kind] of cfg.legend ?? []) {
    const ok = kind === 'ok';
    svg += label(W - tw(text) - 12, 12 + (ok ? 0 : 42), text, ok ? FOREST : RED, '#fff');
    void lx;
  }

  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${svg}</svg>`);
  await sharp(base).composite([{ input: overlay }]).png({ compressionLevel: 9, palette: false }).toFile(path.join(OUT, `${name}.png`));
  console.log('ok', name, `${W}x${H}`);
}

await mkdir(OUT, { recursive: true });
const only = process.argv[3];
for (const [name, cfg] of Object.entries(SHOTS)) if (!only || only === name) await run(name, cfg);
