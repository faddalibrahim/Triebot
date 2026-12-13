import { describe, it, expect } from 'vitest';
import { filterGhostWords } from './word-filter';

const run = (words: string[], blocklist: string[] = []) => filterGhostWords(words, blocklist);

describe('filterGhostWords', () => {
  it('keeps only words of 4+ lowercase letters', () => {
    expect(run(['cat', 'cats2', 'dog-s', 'Ghost', 'ghost', 'abcd'])).toEqual(['abcd', 'ghost']);
  });

  it('drops plurals when the singular is in the list', () => {
    const out = run(['apple', 'apples', 'box', 'boxes', 'city', 'cities', 'glass', 'bonus', 'basis']);
    expect(out).toContain('apple');
    expect(out).not.toContain('apples');
    expect(out).not.toContain('boxes');
    expect(out).not.toContain('cities');
    // Words that merely end in s stay
    expect(out).toEqual(expect.arrayContaining(['glass', 'bonus', 'basis']));
  });

  it('drops -ing and -ed verb forms when the base verb is in the list', () => {
    const out = run(['walk', 'walking', 'walked', 'make', 'making', 'stop', 'stopped', 'stopping', 'race', 'raced']);
    expect(out).toEqual(['make', 'race', 'stop', 'walk']);
  });

  it('keeps -ing and -ed words that have no base verb in the list', () => {
    const out = run(['naked', 'sacred', 'hundred', 'pudding']);
    expect(out).toEqual(['hundred', 'naked', 'pudding', 'sacred']);
  });

  it('keeps the hand-picked nouns even when a base exists', () => {
    const out = run(['ceil', 'ceiling', 'morn', 'morning', 'wed', 'wedding']);
    expect(out).toEqual(expect.arrayContaining(['ceiling', 'morning', 'wedding']));
  });

  it('drops blocklisted words', () => {
    expect(run(['ghost', 'badword'], ['badword'])).toEqual(['ghost']);
  });

  it('returns a sorted list without duplicates', () => {
    expect(run(['zebra', 'apple', 'apple', 'mango'])).toEqual(['apple', 'mango', 'zebra']);
  });
});
