"use client"

import React from 'react';
import { Bot, Check, X } from 'lucide-react';
import { useGameStore } from "@/store/use-game-store";
import { cn } from "@/lib/utils";
import { OWNER_PLAYER, OWNER_BOT } from "@/lib/constants";
import { DIFFICULTY_LABELS, THEME_LABELS } from "@/lib/match-summary";
import { LetterTile } from "@/components/brand/letter-tile";

type Side = 'player' | 'bot';

function PlayerSide({ side, name, wins, active }: { side: Side; name: string; wins: number; active: boolean }) {
  const isBot = side === 'bot';
  return (
    <div className={cn('flex items-center gap-3 min-w-0', isBot && 'flex-row-reverse text-right')}>
      <span className="relative shrink-0">
        {isBot ? (
          <span className="inline-flex w-10 h-11 items-center justify-center rounded-lg border bg-[#221d3f] border-neo-purple/40 text-neo-purple shadow-[0_4px_0_0_rgba(0,0,0,0.4)]">
            <Bot aria-hidden size={20} strokeWidth={2.25} />
          </span>
        ) : (
          <LetterTile letter={(name.trim()[0] ?? 'Y').toUpperCase()} tone="player" size="sm" className="w-10 h-11" />
        )}
        {/* Whose turn: a light under the active player's tile */}
        <span
          aria-hidden
          className={cn(
            'absolute -bottom-2 left-1/2 -translate-x-1/2 h-1 rounded-full transition-[width,opacity] duration-200 ease-out',
            isBot ? 'bg-neo-purple' : 'bg-neo-cyan',
            active ? 'w-6 opacity-100' : 'w-0 opacity-0'
          )}
        />
      </span>
      <div className="min-w-0">
        <p className={cn('hidden sm:block text-[11px] font-bold uppercase tracking-[0.16em] truncate', isBot ? 'text-neo-purple' : 'text-neo-cyan')}>
          {name}
        </p>
        <p className="text-2xl font-black text-white tabular-nums leading-none sm:mt-1" aria-label={`${name}: ${wins} ${wins === 1 ? 'round' : 'rounds'} won`}>
          {wins}
        </p>
      </div>
    </div>
  );
}

export const GameHeader: React.FC = () => {
  const round = useGameStore((s) => s.round);
  const totalRounds = useGameStore((s) => s.totalRounds);
  const roundWinners = useGameStore((s) => s.roundWinners);
  const matchConfig = useGameStore((s) => s.matchConfig);
  const isPlayerTurn = useGameStore((s) => s.isPlayerTurn);
  const roundOver = useGameStore((s) => !!s.roundResult?.show);

  const playerWins = roundWinners.filter((w) => w === OWNER_PLAYER).length;
  const botWins = roundWinners.filter((w) => w === OWNER_BOT).length;
  const dot = totalRounds <= 5 ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-2 flex-none relative z-10">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl border border-white/10 bg-neo-surface/50 px-3 sm:px-5 py-3">
        <PlayerSide side="player" name={matchConfig.playerName || 'You'} wins={playerWins} active={isPlayerTurn && !roundOver} />

        <div className="flex flex-col items-center gap-2">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
            Round {round} <span className="text-zinc-600">of {totalRounds}</span>
          </p>
          <ol className="flex items-center gap-1" aria-label="Rounds">
            {Array.from({ length: totalRounds }, (_, i) => {
              const winner = roundWinners[i];
              const current = i + 1 === round && !winner;
              return (
                <li
                  key={i}
                  aria-label={`Round ${i + 1}: ${winner === OWNER_PLAYER ? 'you won' : winner === OWNER_BOT ? 'Triebot won' : current ? 'now' : 'not played'}`}
                  className={cn(
                    'rounded-md flex items-center justify-center border',
                    dot,
                    winner === OWNER_PLAYER && 'bg-neo-cyan border-neo-cyan text-black',
                    winner === OWNER_BOT && 'bg-neo-purple border-neo-purple text-white',
                    !winner && current && 'border-white/60 bg-white/10',
                    !winner && !current && 'border-white/10 bg-white/[0.03]'
                  )}
                >
                  {winner === OWNER_PLAYER && <Check aria-hidden size={13} strokeWidth={3.5} />}
                  {winner === OWNER_BOT && <X aria-hidden size={13} strokeWidth={3.5} />}
                </li>
              );
            })}
          </ol>
          <p className="hidden sm:block text-[11px] text-zinc-500">
            {DIFFICULTY_LABELS[matchConfig.difficulty]} · {THEME_LABELS[matchConfig.theme] ?? matchConfig.theme}
          </p>
        </div>

        <PlayerSide side="bot" name="Triebot" wins={botWins} active={!isPlayerTurn && !roundOver} />
      </div>
    </header>
  );
};
