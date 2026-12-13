// Pure rules for what the player can do on the play screen. No React, no DOM.

export const MIN_WORD_LENGTH = 4;

export interface KeyLike {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  altKey?: boolean;
  repeat?: boolean;
  /** True when the key was typed into an input, textarea or contenteditable. */
  inEditableField?: boolean;
}

/** The letter a physical key press plays, or null if it should be ignored. */
export function letterFromKey(e: KeyLike): string | null {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.inEditableField) return null;
  if (!/^[a-z]$/i.test(e.key)) return null;
  return e.key.toUpperCase();
}

export interface ChallengeState {
  enabled: boolean;
  /** Short reason shown under the button; explains a disabled state. */
  hint: string;
}

export function challengeAvailability(s: {
  fragmentLength: number;
  isPlayerTurn: boolean;
  roundOver: boolean;
}): { bluff: ChallengeState; word: ChallengeState } {
  if (s.roundOver) {
    return {
      bluff: { enabled: false, hint: 'Round over' },
      word: { enabled: false, hint: 'Round over' },
    };
  }
  if (!s.isPlayerTurn) {
    return {
      bluff: { enabled: false, hint: 'On your turn' },
      word: { enabled: false, hint: 'On your turn' },
    };
  }
  return {
    bluff:
      s.fragmentLength > 0
        ? { enabled: true, hint: 'No word starts like this' }
        : { enabled: false, hint: 'Play a letter first' },
    word:
      s.fragmentLength >= MIN_WORD_LENGTH
        ? { enabled: true, hint: 'That is already a word' }
        : { enabled: false, hint: `Needs ${MIN_WORD_LENGTH}+ letters` },
  };
}

export function canForfeit(s: { roundOver: boolean }): boolean {
  return !s.roundOver;
}
