import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DemoBoard } from './demo-board';
import { LetterTile } from '@/components/brand/letter-tile';
import { linkPrimary, linkSecondary } from './link-styles';
import { DICTIONARY_WORD_COUNT } from '@/lib/constants';

export const Hero: React.FC = () => {
  return (
    <section className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-16 lg:pt-20 lg:pb-16 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-10 items-center">
      <div className="text-center lg:text-left">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-zinc-400">
          The word game Ghost, against a bot
        </p>

        <h1 className="mt-5 text-[2.75rem] leading-[1.02] sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white text-balance">
          Don&apos;t finish the word
          <LetterTile
            letter="?"
            tone="slot-player"
            size="sm"
            className="ml-3 align-middle -translate-y-1 sm:-translate-y-1.5 motion-safe:animate-pulse"
          />
        </h1>

        <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-zinc-400 leading-relaxed text-pretty">
          You and Triebot take turns adding one letter. Whoever completes a real word of four or more letters
          loses the round. Triebot knows {DICTIONARY_WORD_COUNT.toLocaleString('en-US')} words and almost never slips.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
          <Link href="/lobby" className={linkPrimary}>
            Play Triebot <ArrowRight aria-hidden size={20} />
          </Link>
          <Link href="#moves" className={linkSecondary}>
            How a turn works
          </Link>
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1 justify-center lg:justify-start text-sm text-zinc-500">
          <li>No sign-up</li>
          <li aria-hidden className="hidden sm:list-item">·</li>
          <li>Plays in your browser</li>
          <li aria-hidden className="hidden sm:list-item">·</li>
          <li>Easy, Medium or Hard</li>
        </ul>
      </div>

      <DemoBoard />
    </section>
  );
};
