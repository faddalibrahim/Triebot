// Builds data/dictionary.json from a full word list.
//
// Usage (Node 23.6+ runs the TypeScript import directly):
//   node tools/build-full-dictionary.mjs <words.txt> <blocklist.txt> [out.json]
//
// Sources used for the current dictionary:
//   words:     ENABLE (public domain) https://raw.githubusercontent.com/dolph/dictionary/master/enable1.txt
//   blocklist: https://raw.githubusercontent.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words/master/en
// After rebuilding, update DICTIONARY_WORD_COUNT in lib/constants.ts (a test checks it).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { filterGhostWords } from '../lib/word-filter.ts';

const [wordsPath, blocklistPath, outArg] = process.argv.slice(2);
if (!wordsPath || !blocklistPath) {
  console.error('Usage: node tools/build-full-dictionary.mjs <words.txt> <blocklist.txt> [out.json]');
  process.exit(1);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const out = outArg ?? path.join(here, '..', 'data', 'dictionary.json');

const read = (p) => fs.readFileSync(p, 'utf8').split(/\r?\n/).map((w) => w.trim().toLowerCase()).filter(Boolean);
const raw = read(wordsPath);
const words = filterGhostWords(raw, read(blocklistPath));

fs.writeFileSync(out, JSON.stringify(words) + '\n');
console.log(`${raw.length} raw words -> ${words.length} dictionary words -> ${out}`);
