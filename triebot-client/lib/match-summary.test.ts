import { describe, it, expect } from 'vitest';
import { roundsCaption, matchSummary } from './match-summary';

describe('roundsCaption', () => {
  it('calls a single round sudden death', () => {
    expect(roundsCaption(1)).toBe('One round, sudden death');
  });

  it('says how many wins take a best-of match', () => {
    expect(roundsCaption(3)).toBe('Best of 3: first to 2 wins');
    expect(roundsCaption(5)).toBe('Best of 5: first to 3 wins');
    expect(roundsCaption(9)).toBe('Best of 9: first to 5 wins');
  });
});

describe('matchSummary', () => {
  it('lists difficulty, length, timer and word list in plain words', () => {
    expect(
      matchSummary({ difficulty: 'medium', rounds: 5, timeLimit: 30, theme: 'default' })
    ).toBe('Medium · Best of 5 · 30s turns · Any word');
  });

  it('handles a single round and a themed list', () => {
    expect(
      matchSummary({ difficulty: 'hard', rounds: 1, timeLimit: 15, theme: 'countries' })
    ).toBe('Hard · 1 round · 15s turns · Countries');
  });
});
