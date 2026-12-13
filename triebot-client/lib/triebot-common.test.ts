import { describe, it, expect } from 'vitest';
import dictionary from '../data/dictionary.json';
import commonWords from '../data/common-words.json';
import { buildGameTrie, buildCommonTrie } from './trie';
import { Triebot, Difficulty } from './triebot';

const full = new Set(dictionary as string[]);
const common = commonWords as string[];
const commonSet = new Set(common);

function botFrom(difficulty: Difficulty, prefix: string, theme: 'default' | 'countries' = 'default') {
  const bot = new Triebot(difficulty, theme);
  for (const c of prefix) bot.receiveMove(c);
  return bot;
}

function movesFrom(difficulty: Difficulty, prefix: string, runs = 100) {
  const seen = new Set<string | null>();
  for (let i = 0; i < runs; i++) seen.add(botFrom(difficulty, prefix).getNextMove());
  return seen;
}

describe('common words list', () => {
  it('is a sizeable list of everyday words, all inside the full dictionary', () => {
    expect(common.length).toBeGreaterThan(4000);
    expect(common.filter((w) => !full.has(w))).toEqual([]);
    for (const w of ['ghost', 'random', 'outcome', 'castle']) expect(common, w).toContain(w);
    for (const w of ['qursh', 'oquassa', 'xiphoid', 'outcast']) expect(common, w).not.toContain(w);
  });
});

describe('Triebot aims for common words on easy and medium', () => {
  // From OUTC the full list allows OUTCAST, OUTCRY, OUTCROP and OUTCOME; only OUTCOME is common.
  for (const difficulty of ['easy', 'medium'] as const) {
    it(`${difficulty}: from OUTC it heads for OUTCOME`, () => {
      expect([...movesFrom(difficulty, 'outc')]).toEqual(['o']);
    });

    it(`${difficulty}: off the common path it still plays from the full list`, () => {
      // No common word starts with OQUA; the only full-list continuation is OQUASSA.
      expect([...movesFrom(difficulty, 'oqua', 20)]).toEqual(['s']);
    });
  }

  it('hard ignores the common list and only plays winning moves when it has them', () => {
    const node = buildGameTrie('default').root.children.get('o')!.children.get('u')!.children.get('t')!.children.get('c')!;
    const winning = [...node.children.entries()].filter(([, child]) => !child.isWinning).map(([c]) => c);
    const seen = movesFrom('hard', 'outc');
    if (winning.length) for (const c of seen) expect(winning).toContain(c);
  });

  it('other word lists are unaffected', () => {
    const c = botFrom('easy', 'ge', 'countries').getNextMove();
    expect(c).toMatch(/^[a-z]$/);
  });

  // Finishing a common word is a fair blunder (you can spot it and call it); an obscure one is not.
  it('never finishes an obscure word when another legal letter exists', () => {
    const trie = buildGameTrie('default');
    let rand = 11;
    const next = () => (rand = (rand * 16807) % 2147483647) / 2147483647;
    for (let game = 0; game < 300; game++) {
      const difficulty: Difficulty = game % 2 ? 'easy' : 'medium';
      // A random common word gives a realistic opening of 1-4 letters.
      const seed = common[Math.floor(next() * common.length)];
      const prefix = seed.slice(0, 1 + Math.floor(next() * Math.min(4, seed.length - 1)));
      const letter = botFrom(difficulty, prefix).getNextMove();
      if (letter === null) continue;
      const word = prefix + letter;
      expect(trie.startsWith(word), `${prefix} -> ${word} must lead somewhere`).toBe(true);
      if (word.length >= 4 && full.has(word) && !commonSet.has(word)) {
        const legal = [...'abcdefghijklmnopqrstuvwxyz'].filter((c) => trie.startsWith(prefix + c));
        const safe = legal.filter((c) => !((prefix + c).length >= 4 && full.has(prefix + c) && !commonSet.has(prefix + c)));
        expect(safe, `${prefix}: played ${word} although ${safe.join(',')} were safe`).toEqual([]);
      }
    }
  });
});

describe('buildCommonTrie', () => {
  it('names a common word for a common prefix, for the bluff-call explanation', () => {
    expect(buildCommonTrie().getRandomWordWithPrefix('outc')).toBe('outcome');
    expect(buildCommonTrie().getRandomWordWithPrefix('oqua')).toBeNull();
  });
});
