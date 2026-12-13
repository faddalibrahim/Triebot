"use client";

import React, { useEffect, useState } from 'react';
import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DEMO_ROUNDS, demoFrame } from '@/lib/landing-demo';
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion';
import { LetterTile } from '@/components/brand/letter-tile';

const HOLD_RESULT_MS = 3000;
const PLAYER_MS = 650;
const BOT_THINK_MS = 1000;
const FIRST_LETTER_MS = 500;

/** A round of Ghost playing itself, so visitors see the game before reading rules. */
export function DemoBoard() {
  const reduceMotion = usePrefersReducedMotion();
  // Start on a finished round: that is what the server renders and what
  // reduced-motion visitors keep seeing.
  const [pos, setPos] = useState({ round: 0, step: DEMO_ROUNDS[0].letters.length });

  const round = DEMO_ROUNDS[pos.round];
  const frame = demoFrame(round, pos.step);

  useEffect(() => {
    if (reduceMotion) return;
    const done = frame.result !== null;
    const delay = done
      ? HOLD_RESULT_MS
      : pos.step === 0
        ? FIRST_LETTER_MS
        : frame.turn === 'bot'
          ? BOT_THINK_MS
          : PLAYER_MS;
    const t = window.setTimeout(() => {
      setPos((p) =>
        done ? { round: (p.round + 1) % DEMO_ROUNDS.length, step: 0 } : { ...p, step: p.step + 1 }
      );
    }, delay);
    return () => window.clearTimeout(t);
  }, [reduceMotion, pos, frame.result, frame.turn]);

  const shown = reduceMotion ? demoFrame(DEMO_ROUNDS[0], DEMO_ROUNDS[0].letters.length) : frame;
  const status =
    shown.result ?? (shown.turn === 'player' ? 'Your move' : 'Triebot is thinking…');

  return (
    <figure className="relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
      <div className="rounded-3xl border border-white/10 bg-neo-surface/70 p-5 sm:p-7 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        {/* Scoreboard */}
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]">
          <span className="text-zinc-400">Round {pos.round + 1}</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-neo-cyan">
              <span aria-hidden className="w-2 h-2 rounded-full bg-neo-cyan" /> You
            </span>
            <span className="flex items-center gap-1.5 text-neo-purple">
              <Bot aria-hidden size={14} strokeWidth={2.5} /> Triebot
            </span>
          </div>
        </div>

        {/* Board */}
        <div
          aria-hidden
          className="mt-6 h-[7.5rem] sm:h-[8.5rem] rounded-2xl bg-black/25 border border-white/5 flex items-center justify-center gap-2 sm:gap-2.5 px-3"
        >
          {shown.tiles.map((t, i) => (
            <LetterTile
              key={`${pos.round}-${i}`}
              letter={t.letter}
              tone={t.owner}
              size="md"
              animate={!reduceMotion}
            />
          ))}
          {!shown.result && (
            <LetterTile
              letter="?"
              tone={shown.turn === 'player' ? 'slot-player' : 'slot-bot'}
              size="md"
              className="motion-safe:animate-pulse"
            />
          )}
        </div>

        {/* Status */}
        <figcaption
          key={status}
          className={cn(
            'mt-5 min-h-[3rem] text-center text-sm sm:text-base font-semibold leading-snug animate-fade-in',
            shown.result ? 'text-neo-red' : shown.turn === 'player' ? 'text-neo-cyan' : 'text-neo-purple'
          )}
        >
          {status}
        </figcaption>
      </div>
      <p className="mt-3 text-center lg:text-right text-xs text-zinc-500">A sample round, playing on a loop</p>
    </figure>
  );
}
