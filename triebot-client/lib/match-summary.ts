import { DIFFICULTY_EASY, DIFFICULTY_MEDIUM, DIFFICULTY_HARD, THEME_DEFAULT, THEME_COUNTRIES, THEME_ANIMALS, THEME_CAPITALS } from './constants';

export const DIFFICULTY_LABELS: Record<string, string> = {
  [DIFFICULTY_EASY]: 'Easy',
  [DIFFICULTY_MEDIUM]: 'Medium',
  [DIFFICULTY_HARD]: 'Hard',
};

export const THEME_LABELS: Record<string, string> = {
  [THEME_DEFAULT]: 'Any word',
  [THEME_COUNTRIES]: 'Countries',
  [THEME_ANIMALS]: 'Animals',
  [THEME_CAPITALS]: 'Capitals',
};

export function roundsCaption(rounds: number): string {
  if (rounds === 1) return 'One round, sudden death';
  return `Best of ${rounds}: first to ${winsNeeded(rounds)} wins`;
}

export function matchSummary(c: { difficulty: string; rounds: number; timeLimit: number; theme: string }): string {
  return [
    DIFFICULTY_LABELS[c.difficulty] ?? c.difficulty,
    c.rounds === 1 ? '1 round' : `Best of ${c.rounds}`,
    `${c.timeLimit}s turns`,
    THEME_LABELS[c.theme] ?? c.theme,
  ].join(' · ');
}

/** Wins needed to take a match of this many rounds. */
export const winsNeeded = (totalRounds: number) => Math.floor(totalRounds / 2) + 1;

/**
 * A match ends as soon as one side can no longer be caught, or when every round is played.
 * Best of 5 at 3-0 is over: rounds 4 and 5 would change nothing.
 */
export function isMatchDecided(roundWinners: readonly (string | null | undefined)[], totalRounds: number): boolean {
  const need = winsNeeded(totalRounds);
  const player = roundWinners.filter((w) => w === 'player').length;
  const bot = roundWinners.filter((w) => w === 'bot').length;
  return player >= need || bot >= need || player + bot >= totalRounds;
}
