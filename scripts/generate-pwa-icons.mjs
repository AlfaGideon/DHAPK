import { mkdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'assets', 'icon.svg');
const outputDir = path.join(root, 'web', 'icons');

const svg = await readFile(sourcePath);
await mkdir(outputDir, { recursive: true });

function backgroundSvg(rounded) {
  const rx = rounded ? 224 : 0;
  return Buffer.from(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1B2A63"/>
          <stop offset="0.55" stop-color="#0B1020"/>
          <stop offset="1" stop-color="#3B2A78"/>
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" rx="${rx}" fill="url(#bg)"/>
    </svg>
  `);
}

async function renderIcon({ size, output, scale, rounded }) {
  const glyphSize = Math.round(size * scale);
  const glyph = await sharp(svg, { density: 400 })
    .resize(glyphSize, glyphSize, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  await sharp(backgroundSvg(rounded))
    .resize(size, size)
    .composite([{ input: glyph, gravity: sharp.gravity.center }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(outputDir, output));

  console.log(`Generated web/icons/${output} (${size}×${size})`);
}

await renderIcon({ size: 192, output: 'icon-192.png', scale: 0.68, rounded: true });
await renderIcon({ size: 512, output: 'icon-512.png', scale: 0.68, rounded: true });
await renderIcon({ size: 512, output: 'icon-maskable-512.png', scale: 0.5, rounded: false });
await renderIcon({ size: 180, output: 'apple-touch-icon.png', scale: 0.68, rounded: true });
