import React from 'react';
import { Bot, Flag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameStore } from "@/store/use-game-store";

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
    // One fixed-height slot for every phase, so the word below never jumps.
    <div className="h-20 sm:h-24 mb-2 sm:mb-4 flex flex-col items-center justify-center w-full" role="status" aria-live="polite">
      <div
        key={phase}
        className="flex flex-col items-center gap-2 animate-fade-in"
      >
        <div
          className={cn(
            "flex items-center gap-2.5 px-5 py-2 rounded-full border",
            phase === 'player' && "bg-neo-cyan/10 border-neo-cyan/25 text-neo-cyan",
            phase === 'bot' && "bg-neo-purple/10 border-neo-purple/25 text-neo-purple",
            phase === 'over' && "bg-white/5 border-white/10 text-zinc-300"
          )}
        >
          {phase === 'player' && <span aria-hidden className="w-2.5 h-2.5 rounded-full bg-neo-cyan motion-safe:animate-pulse" />}
          {phase === 'bot' && <Bot aria-hidden size={18} strokeWidth={2} className="motion-safe:animate-pulse" />}
          {phase === 'over' && <Flag aria-hidden size={16} strokeWidth={2} />}
          <span className="text-sm sm:text-base font-black uppercase italic tracking-wider leading-none">{title}</span>
        </div>
        <p className="text-[11px] text-zinc-500 uppercase tracking-[0.2em] font-bold min-h-[1lh]">{sub}</p>
      </div>
    </div>
  );
};
