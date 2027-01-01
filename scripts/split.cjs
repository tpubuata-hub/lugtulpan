// node scripts/split.cjs in.png outPrefix [chunk] [scale]
const sharp = require('sharp');
(async () => {
  const [, , inp, pre, chunk = 2700, scale = 0.5] = process.argv;
  const m = await sharp(inp).metadata(); const n = Math.ceil(m.height / chunk);
  for (let i = 0; i < n; i++) {
    const h = Math.min(+chunk, m.height - i * chunk);
    await sharp(inp).extract({ left: 0, top: i * chunk, width: m.width, height: h }).resize(Math.round(m.width * scale)).png().toFile(`${pre}${i}.png`);
  }
  console.log(m.width, m.height, n);
})();
