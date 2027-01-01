/** Dev QA helper: node scripts/shoot.mjs <path> <w>x<h> <out.png> [js-steps-file] [--full] */
import { chromium } from 'playwright';
const [, , path, size, out, steps, ...flags] = process.argv;
const [w, h] = size.split('x').map(Number);
const browser = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 900, isMobile: w < 900 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
page.on('requestfailed', (r) => errors.push('[reqfail] ' + r.url()));
page.on('response', (r) => { if (r.status() >= 400) errors.push(`[${r.status()}] ${r.url()}`); });
await page.goto('http://127.0.0.1:5179' + path, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);
if (steps && steps !== '-') { const fn = (await import(new URL(steps, 'file://' + process.cwd() + '/').href)).default; const r = await fn(page); if (r) console.log('result:', JSON.stringify(r)); }
await page.screenshot({ path: out, fullPage: flags.includes('--full') });
console.log(errors.length ? errors.join('\n') : 'no console errors');
await browser.close();
