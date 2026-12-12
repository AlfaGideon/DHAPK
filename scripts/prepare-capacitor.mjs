import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatePath = path.join(root, 'capacitor.config.template.json');
const outputPath = path.join(root, 'capacitor.config.json');

/* The APK intentionally bundles dist/ locally. DSH_PAGES_URL is used by the
 * web build and APK metadata, but is not a runtime server.url dependency.
 * To make the APK load the live Pages site instead, add a server.url field
 * to this template and inject DSH_PAGES_URL here.
 */
const template = await readFile(templatePath, 'utf8');
const parsed = JSON.parse(template);
await writeFile(outputPath, `${JSON.stringify(parsed, null, 2)}\n`, 'utf8');

console.log(`Capacitor webDir -> ${parsed.webDir}`);
console.log(`Capacitor Android scheme -> ${parsed.server?.androidScheme || 'default'}`);
