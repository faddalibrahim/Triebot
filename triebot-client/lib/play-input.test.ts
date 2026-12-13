import { describe, it, expect } from 'vitest';
import { letterFromKey, challengeAvailability, canForfeit } from './play-input';

describe('letterFromKey (physical keyboard)', () => {
  it('turns a plain letter key into an uppercase letter', () => {
    expect(letterFromKey({ key: 'a' })).toBe('A');
    expect(letterFromKey({ key: 'Z' })).toBe('Z');
  });

  it('ignores keys that are not single letters', () => {
    for (const key of ['Enter', 'Backspace', ' ', '1', 'é', 'ArrowLeft', 'Shift', 'ab']) {
      expect(letterFromKey({ key })).toBeNull();
    }
  });

  it('ignores shortcuts made with Ctrl, Cmd or Alt', () => {
    expect(letterFromKey({ key: 'c', ctrlKey: true })).toBeNull();
    expect(letterFromKey({ key: 'r', metaKey: true })).toBeNull();
    expect(letterFromKey({ key: 'a', altKey: true })).toBeNull();
  });

  it('ignores a held-down key repeating', () => {
    expect(letterFromKey({ key: 'a', repeat: true })).toBeNull();
  });

  it('ignores typing inside a text field', () => {
    expect(letterFromKey({ key: 'a', inEditableField: true })).toBeNull();
  });
});

describe('challengeAvailability', () => {
  const myTurn = { isPlayerTurn: true, roundOver: false };

  it('blocks both challenges before any letter is played, and says why', () => {
    const a = challengeAvailability({ ...myTurn, fragmentLength: 0 });
    expect(a.bluff.enabled).toBe(false);
    expect(a.bluff.hint).toMatch(/letter/i);
    expect(a.word.enabled).toBe(false);
  });

  it('allows a bluff call once there is a letter', () => {
    expect(challengeAvailability({ ...myTurn, fragmentLength: 1 }).bluff.enabled).toBe(true);
  });

  it('blocks a word call until the fragment has 4 letters, and says why', () => {
    const three = challengeAvailability({ ...myTurn, fragmentLength: 3 });
    expect(three.word.enabled).toBe(false);
    expect(three.word.hint).toMatch(/4/);
    expect(challengeAvailability({ ...myTurn, fragmentLength: 4 }).word.enabled).toBe(true);
  });

  it('blocks both challenges on the bot\'s turn', () => {
    const a = challengeAvailability({ isPlayerTurn: false, roundOver: false, fragmentLength: 5 });
    expect(a.bluff.enabled).toBe(false);
    expect(a.word.enabled).toBe(false);
  });

  it('blocks both challenges once the round is over', () => {
    const a = challengeAvailability({ isPlayerTurn: true, roundOver: true, fragmentLength: 5 });
    expect(a.bluff.enabled).toBe(false);
    expect(a.word.enabled).toBe(false);
  });
});

describe('canForfeit', () => {
  it('is allowed on either turn while the round is in play', () => {
    expect(canForfeit({ roundOver: false })).toBe(true);
  });

  it('is not offered while the round result is showing', () => {
    expect(canForfeit({ roundOver: true })).toBe(false);
  });
});
