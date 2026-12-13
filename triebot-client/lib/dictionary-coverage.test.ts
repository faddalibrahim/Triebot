import { describe, it, expect } from 'vitest';
import dictionary from '../data/dictionary.json';
import { DICTIONARY_WORD_COUNT } from './constants';

const words = new Set(dictionary as string[]);

describe('default dictionary coverage', () => {
  it('is comprehensive, not a short list of common words', () => {
    expect(words.size).toBeGreaterThan(40000);
  });

  it('has the words players reached for and found missing', () => {
    for (const w of ['outcast', 'outcry', 'outcrop', 'random', 'ghost', 'crane', 'quiz', 'jazz']) {
      expect(words.has(w), w).toBe(true);
    }
  });

  it('still follows the house rules: no plurals or verb forms', () => {
    for (const w of ['apples', 'bananas', 'walking', 'walked', 'walks', 'cities']) {
      expect(words.has(w), w).toBe(false);
    }
  });

  it('keeps the bluff in the landing demo honest: no word starts with QUX', () => {
    expect([...words].some((w) => w.startsWith('qux'))).toBe(false);
  });

  it('matches the word count shown to players', () => {
    expect(DICTIONARY_WORD_COUNT).toBe(words.size);
  });
});
