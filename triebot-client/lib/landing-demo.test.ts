import { describe, it, expect } from 'vitest';
import { DEMO_ROUNDS, demoFrame } from './landing-demo';

describe('landing page demo rounds', () => {
  it('alternates letters starting with the player', () => {
    for (const round of DEMO_ROUNDS) {
      const last = demoFrame(round, round.letters.length);
      last.tiles.forEach((t, i) => expect(t.owner).toBe(i % 2 === 0 ? 'player' : 'bot'));
    }
  });

  it('shows no letters and the player to move at step 0', () => {
    const f = demoFrame(DEMO_ROUNDS[0], 0);
    expect(f.tiles).toHaveLength(0);
    expect(f.turn).toBe('player');
    expect(f.result).toBeNull();
  });

  it('reveals one more letter per step and flips the turn', () => {
    const f = demoFrame(DEMO_ROUNDS[0], 1);
    expect(f.tiles.map((t) => t.letter).join('')).toBe(DEMO_ROUNDS[0].letters.slice(0, 1));
    expect(f.turn).toBe('bot');
  });

  it('shows the result only once every letter is down', () => {
    const r = DEMO_ROUNDS[0];
    expect(demoFrame(r, r.letters.length - 1).result).toBeNull();
    expect(demoFrame(r, r.letters.length).result).toBe(r.result);
  });

  it('clamps steps past the end to the final frame', () => {
    const r = DEMO_ROUNDS[0];
    expect(demoFrame(r, 99)).toEqual(demoFrame(r, r.letters.length));
  });

  it('every round ends with a result the rules support', () => {
    expect(DEMO_ROUNDS.length).toBeGreaterThanOrEqual(2);
    for (const r of DEMO_ROUNDS) expect(r.result.length).toBeGreaterThan(0);
  });
});
