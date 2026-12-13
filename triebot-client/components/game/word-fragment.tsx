import React from 'react';
import { Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useGameStore } from "@/store/use-game-store";
import { OWNER_PLAYER, OWNER_BOT } from "@/lib/constants";

export interface Move {
  letter: string;
  owner: typeof OWNER_PLAYER | typeof OWNER_BOT;
}

const tileBig = "w-12 h-16 md:w-16 md:h-20 text-3xl md:text-5xl";
const tileCompact = "w-10 h-14 md:w-14 md:h-[4.5rem] text-2xl md:text-4xl";
const tileTiny = "w-8 h-11 md:w-12 md:h-16 text-xl md:text-3xl";

function tileSize(letters: number) {
  if (letters > 12) return tileTiny;
  if (letters > 8) return tileCompact;
  return tileBig;
}

export const WordFragment: React.FC = () => {
  const moves = useGameStore((s) => s.moves);
  const isPlayerTurn = useGameStore((s) => s.isPlayerTurn);
  const roundOver = useGameStore((s) => !!s.roundResult?.show);

  const word = moves.map((m) => m.letter).join('');
  // Long words get smaller tiles so they still fit a short phone screen.
  const tile = cn("rounded-lg flex items-center justify-center", tileSize(moves.length));
  const label = word
    ? `Word so far: ${moves.map((m) => `${m.letter.toUpperCase()}${m.owner === OWNER_BOT ? ' (Triebot)' : ' (you)'}`).join(', ')}`
    : 'No letters yet';

  return (
    <div className="w-full flex justify-center items-center pb-2 shrink-0">
      <ol aria-label={label} className="flex gap-2 sm:gap-3 flex-wrap justify-center px-2 w-full">
        {moves.map((move, idx) => {
          const isBot = move.owner === OWNER_BOT;
          return (
            <li
              key={`${idx}-${move.letter}-${move.owner}`}
              aria-hidden
              className={cn(
                tile,
                "relative bg-neo-surface border font-black uppercase shadow-lg animate-enter-letter",
                isBot ? "text-bot-move border-neo-purple/25" : "text-player-move border-neo-cyan/25"
              )}
            >
              {move.letter}
              {/* A second cue besides colour: Triebot's letters carry its badge. */}
              {isBot && (
                <Bot
                  size={10}
                  strokeWidth={2.5}
                  className="absolute top-0.5 right-0.5 md:top-1.5 md:right-1.5 text-neo-purple/70"
                />
              )}
            </li>
          );
        })}

        {/* The slot for the next letter */}
        {!roundOver && (
          <li
            aria-hidden
            className={cn(
              tile,
              "border-2 border-dashed transition-colors duration-200",
              isPlayerTurn ? "border-neo-cyan/30 bg-player-move/5" : "border-neo-purple/30 bg-bot-move/5"
            )}
          >
            <span
              className={cn(
                "font-bold text-2xl md:text-4xl motion-safe:animate-pulse",
                isPlayerTurn ? "text-player-move" : "text-bot-move"
              )}
            >
              ?
            </span>
          </li>
        )}
      </ol>
    </div>
  );
};
