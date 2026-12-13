// Builds data/common-words.json: everyday words Triebot aims for on easy and medium.
//
// Usage: node tools/build-common-words.mjs <common-source.json> [out.json]
//
// The source is the app's original 5,184-word list (data/dictionary.json at commit b8be44e):
//   git show b8be44e:triebot-client/data/dictionary.json > common-source.json
// Only words that are also in data/dictionary.json are kept. That drops its junk entries
// and keeps every common word a valid word under the full list's rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [sourcePath, outArg] = process.argv.slice(2);
if (!sourcePath) {
  console.error('Usage: node tools/build-common-words.mjs <common-source.json> [out.json]');
  process.exit(1);
}
const here = path.dirname(fileURLToPath(import.meta.url));
const full = new Set(JSON.parse(fs.readFileSync(path.join(here, '..', 'data', 'dictionary.json'), 'utf8')));
const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
const words = [...new Set(source.map((w) => String(w).trim().toLowerCase()))].filter((w) => full.has(w)).sort();
const out = outArg ?? path.join(here, '..', 'data', 'common-words.json');
fs.writeFileSync(out, JSON.stringify(words) + '\n');
console.log(`${source.length} source words -> ${words.length} common words -> ${out}`);
