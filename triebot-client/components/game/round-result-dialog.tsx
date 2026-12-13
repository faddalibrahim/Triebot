"use client"

import React from 'react';
import { ArrowRight, LogOut, RotateCcw } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useGameStore } from '@/store/use-game-store';
import { cn } from '@/lib/utils';
import {
  OWNER_PLAYER,
  OWNER_BOT,
  CHALLENGE_TIMEOUT,
  CHALLENGE_WORD,
  CHALLENGE_BLUFF,
  THEME_COUNTRIES,
  THEME_CAPITALS,
  THEME_ANIMALS,
} from '@/lib/constants';
import { isMatchDecided, winsNeeded } from '@/lib/match-summary';
import { LetterTile } from '@/components/brand/letter-tile';

type Owner = typeof OWNER_PLAYER | typeof OWNER_BOT;

interface RoundResult {
  type: typeof CHALLENGE_TIMEOUT | typeof CHALLENGE_WORD | typeof CHALLENGE_BLUFF;
  winner: Owner;
  initiator?: Owner;
  solution?: string;
}

function explain(r: RoundResult, word: string, theme: string): string {
  const kind =
    theme === THEME_COUNTRIES ? 'country' : theme === THEME_CAPITALS ? 'capital' : theme === THEME_ANIMALS ? 'animal' : 'word';
  const w = word.toUpperCase();

  if (r.type === CHALLENGE_TIMEOUT) {
    return r.winner === OWNER_BOT ? 'You ran out of time.' : 'Triebot ran out of time.';
  }
  if (r.type === CHALLENGE_WORD) {
    if (r.initiator === OWNER_PLAYER) {
      return r.winner === OWNER_PLAYER
        ? `You caught Triebot finishing a ${kind}: ${w}.`
        : `${w} isn't a finished ${kind} yet, so the call missed.`;
    }
    return r.winner === OWNER_BOT
      ? `You finished a ${kind}: ${w}. Triebot called it.`
      : `Triebot called ${w} a finished ${kind}, but it isn't.`;
  }
  if (r.initiator === OWNER_PLAYER) {
    return r.winner === OWNER_PLAYER
      ? `Good call. No ${kind} starts with ${w}.`
      : `Triebot wasn't bluffing. It was heading for ${r.solution?.toUpperCase() ?? 'a real word'}.`;
  }
  return r.winner === OWNER_BOT
    ? `Triebot called your bluff: no ${kind} starts with ${w}.`
    : `Triebot called a bluff, but you could have made ${r.solution?.toUpperCase() ?? 'a real word'}.`;
}

function headline(matchOver: boolean, won: boolean, playerWins: number, botWins: number) {
  if (!matchOver) return { title: won ? 'Round won' : 'Round lost', good: won };
  if (playerWins > botWins) return { title: 'You beat Triebot', good: true };
  if (playerWins === botWins) return { title: "It's a draw", good: true };
  return { title: 'Triebot wins the match', good: false };
}

interface RoundResultDialogProps {
  onNext: () => void;
  onExit: () => void;
}

/** Shown when a round ends: the final word as tiles, why the round ended, and what's next. */
export function RoundResultDialog({ onNext, onExit }: RoundResultDialogProps) {
  const roundResult = useGameStore((s) => s.roundResult);
  const moves = useGameStore((s) => s.moves);
  const round = useGameStore((s) => s.round);
  const totalRounds = useGameStore((s) => s.totalRounds);
  const roundWinners = useGameStore((s) => s.roundWinners);
  const theme = useGameStore((s) => s.matchConfig.theme);

  const matchOver = isMatchDecided(roundWinners, totalRounds);
  const playerWins = roundWinners.filter((w) => w === OWNER_PLAYER).length;
  const botWins = roundWinners.filter((w) => w === OWNER_BOT).length;
  const won = roundResult?.winner === OWNER_PLAYER;

  const { title, good } = headline(matchOver, won, playerWins, botWins);

  return (
    // Closing only through the buttons: the round must be acknowledged.
    <Dialog open={!!roundResult?.show} onOpenChange={() => {}}>
      <DialogContent className="z-[60] max-h-[calc(100dvh-1.5rem)] overflow-y-auto overscroll-contain sm:max-w-md bg-neo-surface border-white/10 text-white p-6 sm:p-8 rounded-3xl" showCloseButton={false}>
        {roundResult && (
          <>
            <DialogHeader className="items-center text-center gap-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                {matchOver ? 'Match over' : `Round ${round} of ${totalRounds}`}
              </p>
              <DialogTitle
                className={cn('mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight', good ? 'text-neo-cyan' : 'text-neo-red')}
              >
                {title}
              </DialogTitle>

              {moves.length > 0 && (
                <div aria-hidden className="mt-6 flex flex-wrap justify-center gap-1.5">
                  {moves.map((m, i) => (
                    <LetterTile key={i} letter={m.letter} tone={m.owner === OWNER_BOT ? 'bot' : 'player'} size={moves.length > 14 ? 'xs' : 'sm'} />
                  ))}
                </div>
              )}

              <DialogDescription className="mt-5 text-zinc-300 text-base leading-relaxed text-pretty">
                {explain(roundResult, moves.map((m) => m.letter).join(''), theme)}
              </DialogDescription>

              <p className="mt-5 flex items-center justify-center gap-3 text-sm font-bold tabular-nums">
                <span className="text-neo-cyan">You {playerWins}</span>
                <span className="text-zinc-600">·</span>
                <span className="text-neo-purple">Triebot {botWins}</span>
                {!matchOver && (
                  <>
                    <span className="text-zinc-600">·</span>
                    <span className="text-zinc-400 font-medium">First to {winsNeeded(totalRounds)}</span>
                  </>
                )}
              </p>
            </DialogHeader>

            <div className="mt-8 flex flex-col gap-2">
              <button
                type="button"
                autoFocus
                onClick={onNext}
                className="inline-flex items-center justify-center gap-2 h-14 rounded-xl bg-neo-purple text-white text-lg font-bold transition-[transform,background-color] duration-150 ease-out hover:bg-[#8d76ff] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/40"
              >
                {matchOver ? (
                  <>
                    <RotateCcw aria-hidden size={18} /> Play again
                  </>
                ) : (
                  <>
                    Next round <ArrowRight aria-hidden size={20} />
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onExit}
                className="inline-flex items-center justify-center gap-2 h-12 rounded-xl text-zinc-400 font-semibold transition-colors hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neo-cyan/40"
              >
                <LogOut aria-hidden size={17} /> {matchOver ? 'Back to setup' : 'Leave match'}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
