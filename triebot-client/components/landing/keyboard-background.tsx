"use client";
import React, { useEffect, useRef } from 'react';

// Enough keys to cover a large desktop (80px cells) or a tall phone (45px cells).
const KEY_COUNT = 360;
const BRAND = 'TRIEBOT';
const SCRAMBLE_EVERY_MS = 400;
const KEYS_PER_SCRAMBLE = 6;

// Deterministic letters so the server and client render the same grid (no hydration flash).
function seededLetters(count: number): string[] {
  let seed = 7;
  return Array.from({ length: count }, () => {
    seed = (seed * 16807) % 2147483647;
    return String.fromCharCode(65 + (seed % 26));
  });
}

const LETTERS = seededLetters(KEY_COUNT);
const isBrandKey = (idx: number) => idx > 40 && idx % 44 === 0;
const brandLetter = (idx: number) => BRAND[Math.floor(idx / 44) % BRAND.length];

export const KeyboardBackground: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  // Scramble a few keys by writing to the DOM directly: no React re-render of
  // hundreds of nodes. Paused for reduced motion and while the tab is hidden.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const keys = Array.from(grid.querySelectorAll<HTMLElement>('[data-scramble]'));
    const id = window.setInterval(() => {
      if (document.hidden) return;
      for (let i = 0; i < KEYS_PER_SCRAMBLE; i++) {
        const key = keys[Math.floor(Math.random() * keys.length)];
        key.textContent = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      }
    }, SCRAMBLE_EVERY_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-hidden className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-30">
      <div
        ref={gridRef}
        className="w-[120vw] h-[120vh] -translate-x-[10vw] -translate-y-[10vh] grid grid-cols-[repeat(auto-fill,minmax(45px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-1.5 md:gap-3 p-2 md:p-4"
      >
        {LETTERS.map((letter, idx) =>
          isBrandKey(idx) ? (
            <div
              key={idx}
              className="w-full aspect-square rounded-md md:rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center font-mono text-xs md:text-xl text-neo-cyan font-extrabold shadow-[0_0_8px_rgba(0,209,255,0.3)]"
            >
              {brandLetter(idx)}
            </div>
          ) : (
            <div
              key={idx}
              data-scramble
              className="w-full aspect-square rounded-md md:rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center font-mono text-xs md:text-xl text-white/20"
            >
              {letter}
            </div>
          )
        )}
      </div>
    </div>
  );
};
