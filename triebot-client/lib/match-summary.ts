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
  return `Best of ${rounds}: first to ${Math.floor(rounds / 2) + 1} wins`;
}

export function matchSummary(c: { difficulty: string; rounds: number; timeLimit: number; theme: string }): string {
  return [
    DIFFICULTY_LABELS[c.difficulty] ?? c.difficulty,
    c.rounds === 1 ? '1 round' : `Best of ${c.rounds}`,
    `${c.timeLimit}s turns`,
    THEME_LABELS[c.theme] ?? c.theme,
  ].join(' · ');
}
