import React from 'react';
import { LetterTile } from '@/components/landing/letter-tile';

/** The Triebot wordmark: your tile and Triebot's tile, side by side. */
export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden className="inline-flex gap-0.5">
        <LetterTile letter="T" tone="player" size="sm" className="w-7 h-8 text-sm rounded" />
        <LetterTile letter="B" tone="bot" size="sm" className="w-7 h-8 text-sm rounded" />
      </span>
      <span className="text-lg font-extrabold tracking-tight text-white">Triebot</span>
    </span>
  );
}
