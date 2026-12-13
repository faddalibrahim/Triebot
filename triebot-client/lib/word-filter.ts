// Turns a raw word list into Triebot's dictionary under the house rules
// (README): 4+ letters, no plurals, no verb tense variants. Pure: no I/O.

const MIN_LENGTH = 4;

// Real words that look like verb forms. Carried over from scripts/build-dictionary.mjs.
const SAFE_WORDS = new Set([
  'bring', 'thing', 'spring', 'string', 'king', 'ring', 'sing', 'wing', 'sling', 'cling', 'fling', 'sting',
  'swing', 'wring', 'morning', 'evening', 'ceiling', 'nothing', 'during', 'wedding', 'meaning',
  'exceed', 'succeed', 'proceed', 'hundred', 'infrared', 'sacred', 'wicked', 'need', 'seed', 'feed',
  'bleed', 'speed', 'weed', 'reed', 'steed', 'deed', 'creed', 'greed', 'breed', 'shed', 'sled', 'united',
  'outlying', 'underlying',
]);

// Singular words whose stem happens to be another word (genu, necropoli, cerci).
const NOT_PLURALS = new Set(['genus', 'necropolis', 'cercis']);

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);

/** stopp -> stop, runn -> run: undo the doubled consonant before -ing / -ed. */
function undoubled(stem: string): string | null {
  const n = stem.length;
  if (n < 3) return null;
  const last = stem[n - 1];
  return last === stem[n - 2] && !VOWELS.has(last) ? stem.slice(0, -1) : null;
}

function isPlural(word: string, all: Set<string>): boolean {
  // -ss words (glass, pass) are never plurals; for the rest, a plural needs its singular in the list,
  // so basis and bonus stay while aaliis (aalii) and emus (emu) go.
  if (!word.endsWith('s') || word.endsWith('ss') || NOT_PLURALS.has(word)) return false;
  if (all.has(word.slice(0, -1))) return true; // apples -> apple
  if (word.endsWith('ves') && (all.has(word.slice(0, -3) + 'f') || all.has(word.slice(0, -3) + 'fe'))) return true; // wolves, knives
  if (word.endsWith('es') && all.has(word.slice(0, -2))) return true; // boxes -> box
  if (word.endsWith('ies') && all.has(word.slice(0, -3) + 'y')) return true; // cities -> city
  return false;
}

function isVerbForm(word: string, all: Set<string>): boolean {
  if (SAFE_WORDS.has(word)) return false;
  const bases: (string | null)[] = [];
  if (word.endsWith('ing')) {
    const stem = word.slice(0, -3);
    bases.push(stem, stem + 'e', undoubled(stem)); // walking, making, stopping
    if (word.endsWith('ying')) bases.push(word.slice(0, -4) + 'ie'); // vying, dying, lying
  } else if (word.endsWith('ed')) {
    const stem = word.slice(0, -2);
    bases.push(stem, word.slice(0, -1), undoubled(stem)); // walked, raced, stopped
    if (word.endsWith('ied')) bases.push(word.slice(0, -3) + 'y'); // carried
  } else {
    return false;
  }
  return bases.some((b) => b !== null && b.length >= 2 && all.has(b));
}

/**
 * Filters a raw word list (any case, any length) into the game dictionary.
 * Plural and verb-form checks look for the base word in the whole raw list,
 * so "boxes" is dropped because "box" exists even though "box" is too short to play.
 */
export function filterGhostWords(words: string[], blocklist: string[]): string[] {
  const all = new Set(words);
  const blocked = new Set(blocklist.map((w) => w.trim().toLowerCase()));
  const kept = new Set<string>();
  for (const word of all) {
    if (word.length < MIN_LENGTH || !/^[a-z]+$/.test(word)) continue;
    if (blocked.has(word)) continue;
    if (isPlural(word, all) || isVerbForm(word, all)) continue;
    kept.add(word);
  }
  return [...kept].sort();
}
