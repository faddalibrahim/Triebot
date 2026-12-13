import React from 'react';
import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameStore } from "@/store/use-game-store";
import { OWNER_PLAYER, OWNER_BOT } from "@/lib/constants";
import { LetterTile } from "@/components/brand/letter-tile";

export interface Move {
  letter: string;
  owner: typeof OWNER_PLAYER | typeof OWNER_BOT;
}

// Tiles step down in size as the word grows, so long words still fit a short phone.
function tileSize(letters: number) {
  if (letters > 12) return "w-8 h-10 text-xl md:w-12 md:h-14 md:text-3xl rounded-md";
  if (letters > 8) return "w-10 h-12 text-2xl md:w-14 md:h-16 md:text-4xl rounded-lg";
  return "w-12 h-14 text-3xl md:w-16 md:h-[4.5rem] md:text-5xl rounded-lg md:rounded-xl";
}

export const WordFragment: React.FC = () => {
  const moves = useGameStore((s) => s.moves);
  const isPlayerTurn = useGameStore((s) => s.isPlayerTurn);
  const roundOver = useGameStore((s) => !!s.roundResult?.show);

  const size = tileSize(moves.length);
  const label = moves.length
    ? `Word so far: ${moves.map((m) => `${m.letter.toUpperCase()}${m.owner === OWNER_BOT ? ' (Triebot)' : ' (you)'}`).join(', ')}`
    : 'No letters yet';

  return (
    <div className="w-full rounded-3xl border border-white/5 bg-black/25 px-3 py-6 sm:py-8 min-h-[7rem] sm:min-h-[9rem] flex items-center justify-center">
      <ol aria-label={label} className="flex gap-1.5 sm:gap-2.5 flex-wrap justify-center w-full">
        {moves.map((move, idx) => {
          const isBot = move.owner === OWNER_BOT;
          return (
            <li key={`${idx}-${move.letter}-${move.owner}`} aria-hidden className="relative">
              <LetterTile letter={move.letter} tone={isBot ? 'bot' : 'player'} animate className={size} />
              {/* A second cue besides colour: Triebot's letters carry its badge. */}
              {isBot && (
                <Bot size={10} strokeWidth={2.5} className="absolute top-0.5 right-0.5 md:top-1.5 md:right-1.5 text-neo-purple/70" />
              )}
            </li>
          );
        })}

        {/* The slot for the next letter */}
        {!roundOver && (
          <li aria-hidden>
            <LetterTile
              letter="?"
              tone={isPlayerTurn ? 'slot-player' : 'slot-bot'}
              className={cn(size, "motion-safe:animate-pulse")}
            />
          </li>
        )}
      </ol>
    </div>
  );
};
