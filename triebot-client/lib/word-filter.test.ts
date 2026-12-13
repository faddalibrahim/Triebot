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

  it('drops plurals of words ending in i or u, and -ves plurals', () => {
    const out = run(['aalii', 'aaliis', 'emu', 'emus', 'wolf', 'wolves', 'knife', 'knives', 'olive', 'olives']);
    expect(out).toEqual(['aalii', 'knife', 'olive', 'wolf']);
  });

  it('keeps words ending in -is, -us or -ves that are not plurals', () => {
    const out = run(['basis', 'bonus', 'virus', 'chorus', 'mauve', 'mauves', 'nerve', 'nerves']);
    expect(out).toEqual(['basis', 'bonus', 'chorus', 'mauve', 'nerve', 'virus']);
  });

  it('keeps singulars that only look like plurals of another word', () => {
    const out = run(['genu', 'genus', 'necropoli', 'necropolis', 'cerci', 'cercis']);
    expect(out).toEqual(expect.arrayContaining(['genus', 'necropolis', 'cercis']));
  });

  it('drops -ing and -ed verb forms when the base verb is in the list', () => {
    const out = run(['walk', 'walking', 'walked', 'make', 'making', 'stop', 'stopped', 'stopping', 'race', 'raced']);
    expect(out).toEqual(['make', 'race', 'stop', 'walk']);
  });

  it('drops -ying forms of -ie verbs', () => {
    const out = run(['vie', 'vying', 'die', 'dying', 'lie', 'lying', 'tie', 'tying', 'envy', 'envying']);
    expect(out).toEqual(['envy']);
  });

  it('keeps -ying adjectives that are not just verb forms', () => {
    const out = run(['outlie', 'outlying', 'underlie', 'underlying']);
    expect(out).toEqual(expect.arrayContaining(['outlying', 'underlying']));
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
