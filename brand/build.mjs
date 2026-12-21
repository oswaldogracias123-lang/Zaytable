// Builds the Zaytable logo set (SVG with outlined type, plus PNG exports) into brand/.
// Run from the repo root:  PPTR_DIR=<folder with node_modules holding opentype.js, puppeteer-core,
// @fontsource/archivo and @fontsource/jetbrains-mono> node brand/build.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dep = createRequire(join(process.env.PPTR_DIR || here, 'x.js'));
const opentype = dep('opentype.js');
const font = (pkg, file) => {
  const b = readFileSync(dep.resolve(`${pkg}/files/${file}`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
};
const ARCHIVO = font('@fontsource/archivo', 'archivo-latin-900-normal.woff');
const MONO = font('@fontsource/jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff');

export const C = { cream: '#FFF8EE', burgundy: '#6B0F1A', ink: '#21150F', pink: '#F6C9C0', dotOnDark: '#C23A48' };

/** Outlines `text` starting at x, on `baseline`; tracking in em. Returns { d, width }. */
function type(f, text, x, baseline, size, tracking = 0) {
  const scale = size / f.unitsPerEm;
  const glyphs = f.stringToGlyphs(text);
  let pen = x;
  let d = '';
  glyphs.forEach((g, i) => {
    d += g.getPath(pen, baseline, size).toPathData(2);
    pen += g.advanceWidth * scale;
    if (i < glyphs.length - 1) pen += (f.getKerningValue(g, glyphs[i + 1]) * scale) + tracking * size;
  });
  return { d, width: pen - x };
}
const bbox = (f, ch, size) => {
  const b = f.charToGlyph(ch).getBoundingBox();
  const s = size / f.unitsPerEm;
  return { x1: b.x1 * s, x2: b.x2 * s, y2: b.y2 * s, w: (b.x2 - b.x1) * s };
};

// ── wordmark: ZAYTABLE + square dot ────────────────────────────────────────────
function wordmark({ size = 200, ink = C.ink, dot = C.burgundy, x = 0, baseline } = {}) {
  baseline ??= size * 0.688;
  const word = type(ARCHIVO, 'ZAYTABLE', x, baseline, size, -0.03);
  const p = bbox(ARCHIVO, '.', size);
  const gap = size * 0.02;
  const dotX = x + word.width + gap;
  const s = p.y2; // the period is square: height = width
  const body = `<path d="${word.d}" fill="${ink}"/><rect x="${(dotX).toFixed(2)}" y="${(baseline - s).toFixed(2)}" width="${s.toFixed(2)}" height="${s.toFixed(2)}" fill="${dot}"/>`;
  return { body, width: word.width + gap + s, height: size * 0.688 };
}

// ── mark: burgundy tile, scan-frame corners, Z + dot ───────────────────────────
function mark({ s = 1024, bg = C.burgundy, fg = C.cream, accent = C.pink, rx = 0.22, frame = true } = {}) {
  const cap = s * 0.41;
  const size = (cap / 688) * 1000;
  const z = bbox(ARCHIVO, 'Z', size);
  const dot = cap * 0.27;
  const gap = s * 0.018;
  const total = z.w + gap + dot;
  const x = (s - total) / 2 - z.x1;
  const baseline = s / 2 + cap / 2;
  const zp = type(ARCHIVO, 'Z', x, baseline, size).d;
  const dx = x + z.x2 + gap;
  let corners = '';
  if (frame) {
    const i = s * 0.155, L = s * 0.15, w = s * 0.045, r = w * 0.5;
    const pts = [
      [i, i, 1, 1], [s - i, i, -1, 1], [i, s - i, 1, -1], [s - i, s - i, -1, -1],
    ];
    corners = pts
      .map(([cx, cy, sx, sy]) => `<path d="M${cx + sx * L} ${cy}H${cx}V${cy + sy * L}" fill="none" stroke="${accent}" stroke-width="${w}" stroke-linecap="square" stroke-linejoin="miter"/>`)
      .join('');
    void r;
  }
  const tile = rx ? `<rect width="${s}" height="${s}" rx="${s * rx}" fill="${bg}"/>` : `<rect width="${s}" height="${s}" fill="${bg}"/>`;
  return `${tile}${corners}<path d="${zp}" fill="${fg}"/><rect x="${dx.toFixed(2)}" y="${(baseline - dot).toFixed(2)}" width="${dot.toFixed(2)}" height="${dot.toFixed(2)}" fill="${accent}"/>`;
}

const svg = (w, h, body, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" width="${Math.round(w)}" height="${Math.round(h)}">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}${body}</svg>\n`;

// ── lockup: mark + wordmark + tagline ──────────────────────────────────────────
function lockup({ dark = false } = {}) {
  const m = 240;
  const size = 150;
  const wm = wordmark({ size, ink: dark ? C.cream : C.ink, dot: dark ? C.dotOnDark : C.burgundy, x: m + 64, baseline: 132 });
  const tag = type(MONO, 'QR MENU STUDIO', m + 66, 206, 30, 0.32);
  const w = m + 64 + wm.width + 6;
  const body = `<g transform="scale(${m / 1024})">${mark({ s: 1024 })}</g>${wm.body}<path d="${tag.d}" fill="${dark ? C.pink : C.burgundy}"/>`;
  return { body, w, h: m };
}

// ── write files ────────────────────────────────────────────────────────────────
const out = (f) => join(here, f);
mkdirSync(here, { recursive: true });
const files = {};
const put = (name, content) => { writeFileSync(out(name), content); files[name] = content; };

const pad = 0;
const W = wordmark({ size: 200 });
put('zaytable-wordmark.svg', svg(W.width + pad, W.height, W.body));
const Wd = wordmark({ size: 200, ink: C.cream, dot: C.dotOnDark });
put('zaytable-wordmark-cream.svg', svg(Wd.width, Wd.height, Wd.body));
put('zaytable-mark.svg', svg(1024, 1024, mark()));
put('zaytable-mark-cream.svg', svg(1024, 1024, mark({ bg: C.cream, fg: C.burgundy, accent: C.burgundy })));
put('zaytable-mark-ink.svg', svg(1024, 1024, mark({ bg: C.ink, fg: C.cream, accent: C.dotOnDark })));
const L = lockup();
put('zaytable-lockup.svg', svg(L.w, L.h, L.body));
const Ld = lockup({ dark: true });
put('zaytable-lockup-cream.svg', svg(Ld.w, Ld.h, Ld.body));
// favicon: tile without the frame reads better at 16–32 px
put('favicon.svg', svg(64, 64, `<g transform="scale(${64 / 1024})">${mark({ frame: false, rx: 0.25 })}</g>`));
// Instagram / WhatsApp profile: full-bleed square, everything inside the circle crop
put('zaytable-profile.svg', svg(1080, 1080, `<g transform="translate(140 140) scale(${800 / 1024})">${mark({ rx: 0, frame: true })}</g>`, C.burgundy));

// ── PNG exports + preview sheet ────────────────────────────────────────────────
const puppeteer = dep('puppeteer-core');
const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await b.newPage();
async function png(name, svgText, w, h) {
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svgText.replace(/width="\d+" height="\d+"/, `width="${w}" height="${h}"`)}</body></html>`);
  await page.screenshot({ path: out(name), omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
}
const ratio = (n) => { const m = files[n].match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); return +m[2] / +m[1]; };
await png('png/zaytable-mark-1024.png', files['zaytable-mark.svg'], 1024, 1024);
await png('png/zaytable-profile-1080.png', files['zaytable-profile.svg'], 1080, 1080);
await png('png/zaytable-wordmark-2000.png', files['zaytable-wordmark.svg'], 2000, Math.round(2000 * ratio('zaytable-wordmark.svg')));
await png('png/zaytable-wordmark-cream-2000.png', files['zaytable-wordmark-cream.svg'], 2000, Math.round(2000 * ratio('zaytable-wordmark-cream.svg')));
await png('png/zaytable-lockup-2000.png', files['zaytable-lockup.svg'], 2000, Math.round(2000 * ratio('zaytable-lockup.svg')));
await png('png/zaytable-lockup-cream-2000.png', files['zaytable-lockup-cream.svg'], 2000, Math.round(2000 * ratio('zaytable-lockup-cream.svg')));
await png('png/apple-touch-icon-180.png', svg(180, 180, `<g transform="scale(${180 / 1024})">${mark({ rx: 0, frame: false })}</g>`), 180, 180);
await png('png/favicon-32.png', files['favicon.svg'], 32, 32);

const sheet = `<!DOCTYPE html><html><body style="margin:0;font-family:sans-serif;background:#e9e2d6">
<div style="display:grid;grid-template-columns:1fr 1fr;gap:0;width:1600px">
  <div style="background:${C.cream};padding:90px;display:grid;place-items:center;height:420px">${files['zaytable-lockup.svg'].replace(/width="\d+" height="\d+"/, 'width="620"')}</div>
  <div style="background:${C.ink};padding:90px;display:grid;place-items:center;height:420px">${files['zaytable-lockup-cream.svg'].replace(/width="\d+" height="\d+"/, 'width="620"')}</div>
  <div style="background:${C.burgundy};padding:70px;display:flex;gap:50px;align-items:center;justify-content:center;height:420px">
    <div style="width:300px;height:300px;border-radius:50%;overflow:hidden">${files['zaytable-profile.svg'].replace(/width="\d+" height="\d+"/, 'width="300" height="300"')}</div>
    <div style="display:flex;gap:26px;align-items:end;background:${C.cream};padding:28px 32px;border-radius:12px">
      ${[96, 48, 32, 16].map((s) => files['favicon.svg'].replace(/width="\d+" height="\d+"/, `width="${s}" height="${s}"`)).join('')}
    </div>
  </div>
  <div style="background:${C.cream};padding:70px;display:flex;flex-direction:column;gap:60px;align-items:center;justify-content:center;height:420px">
    ${files['zaytable-wordmark.svg'].replace(/width="\d+" height="\d+"/, 'width="560"')}
    <div style="display:flex;gap:40px">${['zaytable-mark.svg', 'zaytable-mark-cream.svg', 'zaytable-mark-ink.svg'].map((n) => files[n].replace(/width="\d+" height="\d+"/, 'width="150" height="150"')).join('')}</div>
  </div>
</div></body></html>`;
writeFileSync(out('preview.html'), sheet);
await page.setViewport({ width: 1600, height: 1200 });
await page.setContent(sheet);
await page.screenshot({ path: out('preview.png'), fullPage: true });
await b.close();
console.log(Object.keys(files).join('\n'));
