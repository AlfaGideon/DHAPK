import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const apkPath = path.join(dist, 'DHAPK.apk');
const apk = await readFile(apkPath);
const sha256 = createHash('sha256').update(apk).digest('hex');

const pagesUrl = (process.env.DSH_PAGES_URL || 'https://alfagideon.github.io/DHAPK/').replace(/\/?$/, '/');
const meta = {
  available: true,
  packageName: 'io.github.alfagideon.dhapk',
  version: process.env.DHAPK_VERSION_NAME || '0.1.0',
  versionCode: Number(process.env.GITHUB_RUN_NUMBER || 1),
  size: apk.length,
  builtAt: new Date().toISOString(),
  commit: (process.env.GITHUB_SHA || 'local').slice(0, 7),
  ref: process.env.GITHUB_REF_NAME || 'local',
  sha256,
  downloadUrl: new URL('DHAPK.apk', pagesUrl).toString(),
};

await writeFile(path.join(dist, 'apk-meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf8');
await writeFile(path.join(dist, 'DHAPK.apk.sha256'), `${sha256}  DHAPK.apk\n`, 'utf8');

const fingerprints = (process.env.DHAPK_FINGERPRINT || '')
  .split(',')
  .map((value) => value.trim())
  .filter(Boolean);

const assetLinks = [
  {
    relation: ['delegate_permission/common.handle_all_urls'],
    target: {
      namespace: 'android_app',
      package_name: meta.packageName,
      sha256_cert_fingerprints: fingerprints,
    },
  },
];

await mkdir(path.join(dist, '.well-known'), { recursive: true });
await writeFile(
  path.join(dist, '.well-known', 'assetlinks.json'),
  `${JSON.stringify(assetLinks, null, 2)}\n`,
  'utf8',
);

console.log(`APK: ${meta.size} bytes`);
console.log(`SHA-256: ${sha256}`);
console.log(`Fingerprints: ${fingerprints.length || 'none'}`);
