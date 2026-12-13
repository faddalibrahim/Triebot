import React from 'react';
import { Zap, Target, Plus, type LucideIcon } from 'lucide-react';
import { LetterTile, type TileTone } from '@/components/brand/letter-tile';

interface Move {
  icon: LucideIcon;
  accent: string;
  title: string;
  body: string;
  tiles: { letter: string; tone: TileTone }[];
}

const MOVES: Move[] = [
  {
    icon: Plus,
    accent: 'text-neo-cyan',
    title: 'Add a letter',
    body: 'Keep the word alive. Your letter must still lead to a real word, without finishing one.',
    tiles: [
      { letter: 'P', tone: 'player' },
      { letter: 'L', tone: 'bot' },
      { letter: 'A', tone: 'player' },
      { letter: '?', tone: 'slot-bot' },
    ],
  },
  {
    icon: Zap,
    accent: 'text-neo-cyan',
    title: 'Call a bluff',
    body: 'Think the last letter leads nowhere? If no word starts that way, you win the round.',
    tiles: [
      { letter: 'Q', tone: 'bot' },
      { letter: 'U', tone: 'player' },
      { letter: 'X', tone: 'bot' },
    ],
  },
  {
    icon: Target,
    accent: 'text-neo-pink',
    title: 'Call a word',
    body: 'Did Triebot just finish a word of four or more letters? Call it and the round is yours.',
    tiles: [
      { letter: 'J', tone: 'player' },
      { letter: 'A', tone: 'bot' },
      { letter: 'Z', tone: 'player' },
      { letter: 'Z', tone: 'bot' },
    ],
  },
];

export const Moves: React.FC = () => {
  return (
    <section id="moves" className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 scroll-mt-8">
      <div className="max-w-2xl">
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
          On your turn, pick one move
        </h2>
        <p className="mt-4 text-base sm:text-lg text-zinc-400 text-pretty">
          Every round is the same three choices. The trick is knowing which one Triebot is waiting for.
        </p>
      </div>

      <ol className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-3">
        {MOVES.map((m, i) => (
          <li key={m.title} className="rounded-3xl border border-white/10 bg-neo-surface/50 p-6 sm:p-7 flex flex-col">
            <div aria-hidden className="h-24 rounded-2xl bg-black/25 border border-white/5 flex items-center justify-center gap-1.5">
              {m.tiles.map((t, j) => (
                <LetterTile key={j} letter={t.letter} tone={t.tone} size="sm" />
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2.5">
              <span className="text-xs font-black text-zinc-500 tabular-nums">0{i + 1}</span>
              <m.icon aria-hidden size={18} className={m.accent} />
              <h3 className="text-lg font-bold text-white">{m.title}</h3>
            </div>
            <p className="mt-2 text-zinc-400 leading-relaxed">{m.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};
