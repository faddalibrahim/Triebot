import React from 'react';
import { cn } from '@/lib/utils';
import { useGameStore } from '@/store/use-game-store';

const R = 17;
const C = 2 * Math.PI * R;

/** The turn clock: a ring that drains in the colour of whoever is on the clock. */
export function TurnTimer() {
  const timeLeft = useGameStore((s) => s.timeLeft);
  const timeLimit = useGameStore((s) => s.matchConfig.timeLimit);
  const isPlayerTurn = useGameStore((s) => s.isPlayerTurn);
  const roundOver = useGameStore((s) => !!s.roundResult?.show);

  const fraction = timeLimit > 0 ? Math.max(0, Math.min(1, timeLeft / timeLimit)) : 0;
  const urgent = timeLeft <= 5 && !roundOver;
  const color = roundOver
    ? '#52525b'
    : urgent
      ? 'var(--color-neo-red)'
      : isPlayerTurn
        ? 'var(--color-neo-cyan)'
        : 'var(--color-neo-purple)';

  return (
    <div
      role="timer"
      aria-label={roundOver ? 'Turn timer stopped' : `${timeLeft} seconds left on ${isPlayerTurn ? 'your' : "Triebot's"} turn`}
      className={cn('relative w-10 h-10 shrink-0 transition-opacity duration-200', roundOver && 'opacity-40')}
    >
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3.5" />
        <circle
          cx="20"
          cy="20"
          r={R}
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - fraction)}
          style={{ stroke: color }}
          className="timer-ring"
        />
      </svg>
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 flex items-center justify-center text-xs font-mono font-bold tabular-nums leading-none',
          urgent ? 'text-neo-red' : 'text-white'
        )}
      >
        {timeLeft}
      </span>
    </div>
  );
}
