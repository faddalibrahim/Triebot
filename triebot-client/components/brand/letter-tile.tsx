import React from 'react';
import { cn } from '@/lib/utils';

export type TileTone = 'player' | 'bot' | 'slot-player' | 'slot-bot' | 'muted';

const TONES: Record<TileTone, string> = {
  player: 'bg-[#0f2a33] border-neo-cyan/35 text-neo-cyan shadow-[0_4px_0_0_rgba(0,0,0,0.4)]',
  bot: 'bg-[#221d3f] border-neo-purple/40 text-neo-purple shadow-[0_4px_0_0_rgba(0,0,0,0.4)]',
  'slot-player': 'border-2 border-dashed border-neo-cyan/40 text-neo-cyan/80',
  'slot-bot': 'border-2 border-dashed border-neo-purple/40 text-neo-purple/80',
  muted: 'bg-neo-surface border-white/10 text-zinc-400 shadow-[0_4px_0_0_rgba(0,0,0,0.4)]',
};

const SIZES = {
  xs: 'w-7 h-8 text-sm rounded',
  sm: 'w-9 h-11 text-lg rounded-md',
  md: 'w-12 h-14 sm:w-14 sm:h-16 text-2xl sm:text-3xl rounded-lg',
  lg: 'w-14 h-[4.5rem] sm:w-[4.5rem] sm:h-[5.5rem] text-4xl sm:text-5xl rounded-xl',
} as const;

interface LetterTileProps {
  letter: string;
  tone: TileTone;
  size?: keyof typeof SIZES;
  animate?: boolean;
  className?: string;
}

/** A chunky letter tile, the visual unit of the whole game. */
export function LetterTile({ letter, tone, size = 'md', animate, className }: LetterTileProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center border font-black uppercase leading-none select-none',
        SIZES[size],
        TONES[tone],
        animate && 'animate-enter-letter',
        className
      )}
    >
      {letter}
    </span>
  );
}
