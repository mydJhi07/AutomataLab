import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const original = readFileSync(new URL('../public/art/hero.webp', import.meta.url));
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || 'msedge' });
try {
  const page = await browser.newPage();
  for (const width of [480, 800]) {
    const data = await page.evaluate(
      async ({ src, width }) => {
        const image = new Image();
        image.src = src;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.round((width * image.height) / image.width);
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/webp', 0.94).split(',')[1];
      },
      { width, src: 'data:image/webp;base64,' + original.toString('base64') },
    );
    const bytes = Buffer.from(data, 'base64');
    writeFileSync(new URL('../public/art/hero-' + width + '.webp', import.meta.url), bytes);
    console.log(width, bytes.length);
  }
} finally {
  await browser.close();
}
