/**
 * Image pipeline: assets-src/** originals → public/img/** responsive AVIF + WebP,
 * plus src/data/images.json (dimensions, blur placeholders, licence credits).
 *
 *   node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const WIDTHS = { variety: [480, 960, 1600], greenhouse: [640, 960, 1280, 1920, 2800] };

async function process(src, outBase, widths) {
  const img = sharp(src, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  const W = meta.autoOrient?.width ?? meta.width;
  const H = meta.autoOrient?.height ?? meta.height;
  const ws = widths.filter((w) => w <= W * 1.05);
  if (!ws.length || ws[ws.length - 1] < Math.min(W, widths[widths.length - 1]) * 0.9) ws.push(Math.min(W, widths[widths.length - 1]));
  const uniq = [...new Set(ws)].sort((a, b) => a - b);
  for (const w of uniq) {
    const r = sharp(src, { failOn: 'none' }).rotate().resize({ width: w, withoutEnlargement: true });
    await r.clone().avif({ quality: 52, effort: 4 }).toFile(`${outBase}-${w}.avif`);
    await r.clone().webp({ quality: 78 }).toFile(`${outBase}-${w}.webp`);
  }
  const lqip = await sharp(src, { failOn: 'none' }).rotate().resize(20).webp({ quality: 40 }).toBuffer();
  return { w: W, h: H, widths: uniq, lqip: `data:image/webp;base64,${lqip.toString('base64')}` };
}

const out = { varieties: {}, greenhouse: {} };

// Varieties
const vCredits = join('assets-src/varieties/credits.json');
if (existsSync(vCredits)) {
  mkdirSync('public/img/v', { recursive: true });
  for (const v of JSON.parse(readFileSync(vCredits, 'utf8'))) {
    const list = [];
    for (const [i, f] of (v.files || []).entries()) {
      const src = join('assets-src/varieties', f);
      if (!existsSync(src)) { console.warn('missing', src); continue; }
      const name = i === 0 ? v.slug : `${v.slug}-${i + 1}`;
      const info = await process(src, `public/img/v/${name}`, WIDTHS.variety);
      const credit = v.fileCredits?.find((c) => c.file === f) ?? v.fileCredits?.[i] ?? v;
      list.push({ base: `/img/v/${name}`, ...info, credit: { author: credit.author, license: credit.license, licenseUrl: credit.licenseUrl, source: credit.sourcePage } });
      console.log('✓', name, info.w + '×' + info.h);
    }
    out.varieties[v.slug] = list;
  }
}

// Greenhouse / production
const gCredits = join('assets-src/greenhouse/credits.json');
if (existsSync(gCredits)) {
  mkdirSync('public/img/g', { recursive: true });
  for (const g of JSON.parse(readFileSync(gCredits, 'utf8'))) {
    const src = join('assets-src/greenhouse', g.file);
    if (!existsSync(src)) { console.warn('missing', src); continue; }
    const role = g.file.replace(extname(g.file), '');
    const info = await process(src, `public/img/g/${role}`, WIDTHS.greenhouse);
    out.greenhouse[role] = { base: `/img/g/${role}`, ...info, alt: g.description, credit: { author: g.author, license: g.license, licenseUrl: g.licenseUrl, source: g.sourcePage } };
    console.log('✓', role, info.w + '×' + info.h);
  }
}

writeFileSync('src/data/images.json', JSON.stringify(out, null, 1));
console.log('manifest written');
