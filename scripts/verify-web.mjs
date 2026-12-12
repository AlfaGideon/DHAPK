import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const resolve = (relative) => path.join(dist, relative);

const required = [
  'index.html',
  'styles.css',
  'app.js',
  'config.js',
  'sw.js',
  'offline.html',
  'manifest.webmanifest',
  'apk-meta.json',
  '.nojekyll',
  '.well-known/assetlinks.json',
  'icons/favicon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
];

for (const file of required) {
  await access(resolve(file));
}

const index = await readFile(resolve('index.html'), 'utf8');
for (const reference of ['./styles.css', './app.js', './config.js', './manifest.webmanifest', './icons/favicon.svg']) {
  if (!index.includes(reference)) throw new Error(`index.html is missing ${reference}`);
}

const config = await readFile(resolve('config.js'), 'utf8');
if (!config.includes('window.DHAPK_CONFIG')) throw new Error('config.js is invalid');
new vm.Script(config, { filename: 'config.js' });

const app = await readFile(resolve('app.js'), 'utf8');
new vm.Script(app, { filename: 'app.js' });

const sw = await readFile(resolve('sw.js'), 'utf8');
if (sw.includes('__CACHE_VERSION__')) throw new Error('sw.js cache version was not replaced');
new vm.Script(sw, { filename: 'sw.js' });

const offline = await readFile(resolve('offline.html'), 'utf8');
if (offline.includes('__PAGES_URL__')) throw new Error('offline.html Pages URL was not replaced');

const manifest = JSON.parse(await readFile(resolve('manifest.webmanifest'), 'utf8'));
if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
  throw new Error('manifest.webmanifest has no icons');
}
for (const icon of manifest.icons) {
  await access(resolve(icon.src));
}

console.log(`Verified ${required.length} core files, manifest icons, and JavaScript syntax.`);
