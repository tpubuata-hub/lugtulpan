// Checks horizontal overflow + console errors on every route at every required width.
import { chromium } from 'playwright';
const widths = [360, 375, 390, 430, 768, 1024, 1440];
const routes = ['/', '/catalog', '/catalog/ad-rem', '/catalog/queen-of-night', '/gallery', '/partnership'];
const b = await chromium.launch();
const out = [];
for (const w of widths) {
  const p = await b.newPage({ viewport: { width: w, height: 800 }, hasTouch: w < 900, isMobile: w < 900 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  for (const r of routes) {
    await p.goto('http://127.0.0.1:5179' + r, { waitUntil: 'networkidle' });
    for (let i = 0; i < 25; i++) { await p.mouse.wheel(0, 700); await p.waitForTimeout(40); }
    await p.waitForTimeout(400);
    const res = await p.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const bad = [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > vw + 1 && getComputedStyle(e).position !== 'fixed' && !e.closest('.cprev__grid, .swatches, .footer__huge, .split, .hero__media-wrap, .prod__frames, .partner__img, .drawer'); }).slice(0, 3).map((e) => e.className || e.tagName);
      const smallTargets = [...document.querySelectorAll('button, a.btn, .chip, .icon-btn')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 36 || r.width < 36); }).length;
      return { sw: document.documentElement.scrollWidth, vw, bad, smallTargets };
    });
    if (res.sw > res.vw || res.bad.length) out.push(`${w} ${r} OVERFLOW sw=${res.sw} vw=${res.vw} ${res.bad.join(' | ')}`);
    if (res.smallTargets && w < 900) out.push(`${w} ${r} small touch targets: ${res.smallTargets}`);
  }
  if (errs.length) out.push(`${w} errors: ${errs.join(' ; ')}`);
  await p.close();
}
console.log(out.length ? out.join('\n') : 'all widths clean');
await b.close();
