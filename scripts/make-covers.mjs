// Generates branded blog featured images (1600x840, OG ratio) into src/assets/img/blog/covers/.
// Run: node scripts/make-covers.mjs   (re-run after adding a post; add it to POSTS below)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import * as fk from 'fontkitten';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const p = (...a) => path.join(ROOT, ...a);
const W = 1600, H = 840;

// slug: [photo (relative to src/assets/img), accent phrase in the title]
const POSTS = {
  'google-maps-pack-towing': ['blog/maps-pack.jpg', 'Google Maps Pack'],
  'more-google-reviews-towing': ['tow-truck-route66.jpg', 'Google Reviews'],
  'towing-company-not-getting-calls': ['stranded-driver.jpg', 'Not Getting Calls?'],
  'towing-seo-keywords': ['blog/seo-keywords.jpg', 'Actually Search', 'right bottom'],
  'how-to-get-more-towing-calls': ['blog/direct-calls.jpg', 'More Towing Calls'],
  'gbp-categories-for-towing': ['blog/gbp-categories.jpg', 'Categories'],
  'towing-service-area-google-business-profile': ['blog/service-area.jpg', 'Service Area'],
  'towing-city-pages': ['blog/city-pages.jpg', 'More Towns'],
  'fake-towing-listings-google-maps': ['blog/fake-listings.jpg', 'Fake Towing Listings'],
  'towing-google-business-profile-suspended': ['blog/suspended.jpg', 'Suspended?'],
  'towing-citations': ['blog/citations.jpg', 'Which Listings Matter'],
  'respond-negative-towing-reviews': ['blog/negative-reviews.jpg', 'Negative Towing Reviews'],
  'google-business-profile-photos-towing': ['flatbed.jpg', 'Photos'],
  'towing-call-tracking': ['blog/call-tracking.jpg', 'Which Calls'],
};
const LABEL = { 'towing-seo': 'Towing SEO', gbp: 'Google Business Profile', web: 'Website', reviews: 'Reviews', ads: 'Google Ads', lsa: 'Local Services Ads' };

const C = { forest: '#15370D', mid: '#2A5C1E', dark: '#0E2609', sage: '#728E6D', lsage: '#A9BBA5', gold: '#E5CD82', cream: '#FFF2B4' };

// ---- fonts -> SVG paths ----
// fontkitten can't instance variable fonts, so Bricolage uses a static SemiBold (600, same as site headings)
// from Google Fonts (OFL), kept in scripts/fonts/. Instrument Serif is the site's own file.
const sans = fk.create(fs.readFileSync(p('scripts/fonts/bricolage-600.ttf')));
const sansSm = sans;
const serif = fk.create(fs.readFileSync(p('public/fonts/instrument-serif-italic.woff2')));

function measure(font, text, size, track = 0) {
  return font.glyphsForString(text).reduce((w, g) => w + g.advanceWidth, 0) * size / font.unitsPerEm + track * size * Math.max(text.length - 1, 0);
}
function textPath(font, text, x, y, size, fill, track = 0) {
  const s = size / font.unitsPerEm; let cx = x; let out = '';
  for (const g of font.glyphsForString(text)) {
    const d = g.path.toSVG();
    if (d) out += `<path transform="translate(${cx.toFixed(2)} ${y.toFixed(2)}) scale(${s.toFixed(5)} ${(-s).toFixed(5)})" d="${d}"/>`;
    cx += g.advanceWidth * s + track * size;
  }
  return `<g fill="${fill}">${out}</g>`;
}

// ---- title layout: words tagged accent/plain, greedy wrap ----
function layoutTitle(title, accent, maxW) {
  const i = title.indexOf(accent);
  const parts = i < 0 ? [[title, false]] : [[title.slice(0, i), false], [accent, true], [title.slice(i + accent.length), false]];
  const words = parts.flatMap(([t, a]) => t.split(/\s+/).filter(Boolean).map((w) => ({ w, a })));
  for (let size = 76; size >= 48; size -= 2) {
    const tr = -0.02, sp = size * 0.26;
    const wd = (x) => (x.a ? measure(serif, x.w, size * 1.1) : measure(sans, x.w, size, tr));
    const wrap = (mw) => {
      const lines = [[]]; let lw = 0;
      for (const x of words) {
        const w = wd(x); const add = lines.at(-1).length ? sp + w : w;
        if (lw + add > mw && lines.at(-1).length) { lines.push([x]); lw = w; } else { lines.at(-1).push(x); lw += add; }
      }
      return lines;
    };
    const lines = wrap(maxW);
    if (lines.length > 4) continue;
    // balance: narrowest width that keeps the same line count (like CSS text-wrap: balance)
    let lo = maxW * 0.5, hi = maxW;
    while (hi - lo > 2) { const mid = (lo + hi) / 2; if (wrap(mid).length === lines.length) hi = mid; else lo = mid; }
    return { size, lines: wrap(hi), sp, tr, wd };
  }
}

function logoSvg(x, y, h) {
  const raw = fs.readFileSync(p('public/brand/svg/horizontal/tg-logo-horizontal-on-dark.svg'), 'utf8')
    .replace(/<metadata>[\s\S]*?<\/metadata>/, '').replace(/<title>[\s\S]*?<\/title>/, '');
  const vb = raw.match(/viewBox="([^"]+)"/)[1]; const [, , vw, vh] = vb.split(/\s+/).map(Number);
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg x="${x}" y="${y}" width="${(h * vw / vh).toFixed(1)}" height="${h}" viewBox="${vb}">${inner}</svg>`;
}

const PX = 900, PY = 48, PW = W - PX - 48, PH = H - 96, R = 36; // photo panel

async function make(slug) {
  const md = fs.readFileSync(p('src/content/blog', `${slug}.md`), 'utf8');
  const title = md.match(/^title:\s*"(.*)"$/m)[1];
  const related = md.match(/^related:\s*"(.*)"$/m)[1];
  const [photo, accent, pos = 'attention'] = POSTS[slug];
  const L = layoutTitle(title, accent, 720);

  // background
  const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
<radialGradient id="glow" cx="0.12" cy="0.1" r="0.75"><stop offset="0" stop-color="${C.mid}" stop-opacity="0.85"/><stop offset="1" stop-color="${C.forest}" stop-opacity="0"/></radialGradient>
<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="${C.sage}" fill-opacity="0.16"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="${C.forest}"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<rect width="${PX}" height="${H}" fill="url(#dots)"/>
<g transform="translate(520 520) scale(5)" opacity="0.045"><path d="M 73.64 31.53 A 30 30 0 1 0 80.00 50.00 L 55.5 50" fill="none" stroke="${C.gold}" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" d="M 62.98 35.31 A 8.4 8.4 0 1 0 48.02 35.31 L 55.50 50.00 Z" fill="${C.gold}"/></g>
</svg>`;

  // photo, graded and rounded
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><rect width="${PW}" height="${PH}" rx="${R}" fill="#fff"/></svg>`);
  const ph = await sharp(p('src/assets/img', photo)).resize(PW, PH, { fit: 'cover', position: pos })
    .modulate({ saturation: 0.82, brightness: 0.96 }).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();

  // overlay: photo tint, frame, text
  const top = 278; const lh = L.size * 1.06;
  let title_ = '';
  L.lines.forEach((line, li) => {
    let x = 88; const y = top + L.size + li * lh;
    line.forEach((w, wi) => {
      if (wi) x += L.sp;
      title_ += w.a ? textPath(serif, w.w, x, y, L.size * 1.1, C.gold) : textPath(sans, w.w, x, y, L.size, C.cream, L.tr);
      x += L.wd(w);
    });
  });
  const label = LABEL[related].toUpperCase();
  const lbW = measure(sansSm, label, 17, 0.14) + 48;
  const titleBottom = top + L.size + (L.lines.length - 1) * lh;
  const metaY = Math.max(titleBottom + 74, 690);

  const ov = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs><linearGradient id="tint" x1="0" y1="0" x2="0" y2="1"><stop offset="0.45" stop-color="${C.dark}" stop-opacity="0"/><stop offset="1" stop-color="${C.dark}" stop-opacity="0.7"/></linearGradient>
<linearGradient id="side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.forest}" stop-opacity="0.45"/><stop offset="0.35" stop-color="${C.forest}" stop-opacity="0"/></linearGradient></defs>
<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="${R}" fill="url(#tint)"/>
<rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="${R}" fill="url(#side)"/>
<rect x="${PX + 0.75}" y="${PY + 0.75}" width="${PW - 1.5}" height="${PH - 1.5}" rx="${R}" fill="none" stroke="${C.gold}" stroke-opacity="0.55" stroke-width="1.5"/>
<g transform="translate(${PX + 36} ${PY + PH - 92})">
<rect x="-10" y="-10" width="400" height="76" rx="20" fill="${C.dark}" fill-opacity="0.72"/>
<rect width="56" height="56" rx="14" fill="${C.forest}"/><g transform="translate(5.5 5.5) scale(0.52) translate(-6.91 -6.91)"><path d="M 73.64 31.53 A 30 30 0 1 0 80.00 50.00 L 55.5 50" fill="none" stroke="${C.gold}" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" d="M 62.98 35.31 A 8.4 8.4 0 1 0 48.02 35.31 L 55.50 50.00 Z" fill="${C.gold}"/></g>
${textPath(sansSm, 'TOWING-ONLY SEO', 72, 24, 15, C.gold, 0.14)}${textPath(sansSm, 'Map pack first. Calls, not clicks.', 72, 48, 19, C.cream)}
</g>
${logoSvg(88, 82, 50)}
<rect x="88" y="196" width="${lbW.toFixed(1)}" height="44" rx="22" fill="none" stroke="${C.gold}" stroke-opacity="0.7" stroke-width="1.5"/>
<circle cx="110" cy="218" r="4.5" fill="${C.gold}"/>
${textPath(sansSm, label, 126, 224.5, 17, C.gold, 0.14)}
${title_}
<rect x="88" y="${metaY - 34}" width="56" height="3" rx="1.5" fill="${C.gold}"/>
${textPath(sansSm, 'By Ratul Roy', 88, metaY, 22, C.cream)}${textPath(sansSm, '·  Local SEO specialist  ·  towinggrowth.com', 88 + measure(sansSm, 'By Ratul Roy', 22) + 12, metaY, 22, C.lsage)}
</svg>`;

  const out = p('src/assets/img/blog/covers', `${slug}.jpg`);
  await sharp(Buffer.from(bg)).composite([{ input: ph, left: PX, top: PY }, { input: Buffer.from(ov) }])
    .jpeg({ quality: 86, mozjpeg: true }).toFile(out);
  console.log('ok', slug, L.size, L.lines.length);
}

fs.mkdirSync(p('src/assets/img/blog/covers'), { recursive: true });
const only = process.argv[2];
for (const slug of Object.keys(POSTS)) if (!only || only === slug) await make(slug);
