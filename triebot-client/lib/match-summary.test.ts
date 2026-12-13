import { describe, it, expect } from 'vitest';
import { roundsCaption, matchSummary, isMatchDecided } from './match-summary';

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

describe('isMatchDecided', () => {
  it('ends a best of 5 as soon as one side has 3 wins', () => {
    expect(isMatchDecided(['player', 'player', 'player'], 5)).toBe(true);
    expect(isMatchDecided(['bot', 'player', 'bot', 'bot'], 5)).toBe(true);
  });

  it('keeps going while the match can still be won by either side', () => {
    expect(isMatchDecided(['player', 'player'], 5)).toBe(false);
    expect(isMatchDecided(['player', 'bot', 'player', 'bot'], 5)).toBe(false);
  });

  it('ends a one-round match after its only round', () => {
    expect(isMatchDecided([], 1)).toBe(false);
    expect(isMatchDecided(['bot'], 1)).toBe(true);
  });

  it('ends once every round is played', () => {
    expect(isMatchDecided(['player', 'bot', 'player'], 3)).toBe(true);
  });
});
