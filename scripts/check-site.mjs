import { access, readFile, stat } from 'node:fs/promises';
import { constants } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('public');
const required = [
  'index.html', 'favicon.svg', 'css/styles.css', 'js/main.js',
  'assets/poster.jpg', 'assets/u2-surprise.mp4', 'assets/ticket-reference.png'
];
const failures = [];
for (const relative of required) {
  try {
    await access(resolve(root, relative), constants.R_OK);
    const info = await stat(resolve(root, relative));
    if (info.size === 0) failures.push(`${relative}: archivo vacío`);
  } catch {
    failures.push(`${relative}: falta el archivo`);
  }
}
const html = await readFile(resolve(root, 'index.html'), 'utf8');
for (const asset of ['/css/styles.css', '/js/main.js', '/assets/poster.jpg', '/assets/u2-surprise.mp4']) {
  if (!html.includes(asset)) failures.push(`index.html no referencia ${asset}`);
}
if (!html.includes('name="viewport"')) failures.push('Falta meta viewport');
if (!html.includes('name="description"')) failures.push('Falta meta description');
if (failures.length) {
  console.error('Validación fallida:\n- ' + failures.join('\n- '));
  process.exit(1);
}
console.log(`OK: ${required.length} archivos presentes, no vacíos y referencias principales verificadas.`);
