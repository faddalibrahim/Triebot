// The looping rounds in the landing page's demo board. Pure data and logic: no React.

export type DemoOwner = 'player' | 'bot';

export interface DemoRound {
  /** Letters in play order; the player always plays first. */
  letters: string;
  /** What the round shows when the last letter is down. */
  result: string;
}

export interface DemoFrame {
  tiles: { letter: string; owner: DemoOwner }[];
  turn: DemoOwner;
  result: string | null;
}

// Both checked against data/dictionary.json: GHOST is a word (GHOS is not),
// and no word starts with QUX.
export const DEMO_ROUNDS: DemoRound[] = [
  { letters: 'GHOST', result: 'You finished GHOST. Triebot wins the round.' },
  { letters: 'QUX', result: 'Triebot calls your bluff: no word starts with QUX.' },
];

export function demoFrame(round: DemoRound, step: number): DemoFrame {
  const shown = Math.max(0, Math.min(step, round.letters.length));
  const tiles = round.letters
    .slice(0, shown)
    .split('')
    .map((letter, i) => ({ letter, owner: (i % 2 === 0 ? 'player' : 'bot') as DemoOwner }));
  return {
    tiles,
    turn: shown % 2 === 0 ? 'player' : 'bot',
    result: shown === round.letters.length ? round.result : null,
  };
}
