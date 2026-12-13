import React from 'react';
import { Bot, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameStore } from "@/store/use-game-store";
import { TurnTimer } from './turn-timer';

type Phase = 'player' | 'bot' | 'over';

const COPY: Record<Phase, { title: string; sub: string }> = {
  player: { title: 'Your move', sub: 'Type or tap a letter' },
  bot: { title: 'Triebot is thinking', sub: 'Your turn is next' },
  over: { title: 'Round over', sub: '' },
};

export const TurnIndicator: React.FC = () => {
  const isPlayerTurn = useGameStore((s) => s.isPlayerTurn);
  const roundOver = useGameStore((s) => !!s.roundResult?.show);
  const phase: Phase = roundOver ? 'over' : isPlayerTurn ? 'player' : 'bot';
  const { title, sub } = COPY[phase];

  return (
    // One fixed-height slot for every phase, so the board below never jumps.
    <div className="h-16 sm:h-20 mb-3 sm:mb-5 flex flex-col items-center justify-center gap-1.5 w-full">
      <div className="flex items-center gap-3">
        <TurnTimer />
        <div role="status" aria-live="polite" key={phase} className="animate-fade-in">
          <p
            className={cn(
              'flex items-center gap-2 text-lg sm:text-xl font-extrabold tracking-tight leading-none',
              phase === 'player' && 'text-neo-cyan',
              phase === 'bot' && 'text-neo-purple',
              phase === 'over' && 'text-zinc-300'
            )}
          >
            {phase === 'bot' && <Bot aria-hidden size={20} strokeWidth={2.25} className="motion-safe:animate-pulse" />}
            {phase === 'over' && <Flag aria-hidden size={18} strokeWidth={2.25} />}
            {title}
          </p>
        </div>
      </div>
      <p className="text-xs text-zinc-500 min-h-[1lh]">{sub}</p>
    </div>
  );
};
