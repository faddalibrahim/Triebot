import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/brand/site-header';
import { LetterTile } from '@/components/brand/letter-tile';
import { Moves } from '@/components/landing/moves';
import { linkPrimary } from '@/components/landing/link-styles';
import { WORD_RULES, MATCH_RULES } from '@/lib/rules-copy';
import { DICTIONARY_WORD_COUNT } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'How to play',
  description: 'The rules of Ghost against Triebot: add letters, call bluffs, and never finish the word.',
  alternates: { canonical: '/rules' },
};

function RuleList({ items, wide = false }: { items: readonly { title: string; body: string }[]; wide?: boolean }) {
  return (
    <ul className={`mt-8 grid sm:grid-cols-2 gap-3 ${wide ? 'lg:grid-cols-3' : ''}`}>
      {items.map((r) => (
        <li key={r.title} className="rounded-2xl border border-white/10 bg-neo-surface/50 p-5">
          <p className="font-bold text-white">{r.title}</p>
          <p className="mt-1.5 text-zinc-400 leading-relaxed text-pretty">{r.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function RulesPage() {
  return (
    <div className="relative min-h-screen bg-neo-bg text-foreground selection:bg-neo-purple/30 overflow-x-hidden">
      <SiteHeader current="rules" />

      <main id="main">
        <section className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-neo-cyan">How to play</p>
          <h1 className="mt-4 max-w-3xl text-4xl sm:text-6xl font-extrabold tracking-tight text-white text-balance">
            Take turns adding letters. Don&apos;t be the one to finish a word.
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-400 leading-relaxed text-pretty">
            Ghost is an old word game. Every letter you add must still lead to a real word, but if your letter
            completes one, you lose the round.
          </p>
          <div aria-hidden className="mt-10 flex flex-wrap gap-2">
            {['G', 'H', 'O', 'S'].map((l, i) => (
              <LetterTile key={l} letter={l} tone={i % 2 ? 'bot' : 'player'} />
            ))}
            <LetterTile letter="T" tone="slot-bot" />
          </div>
          <p className="mt-3 text-sm text-zinc-500">GHOS is safe. Whoever adds the T loses.</p>
        </section>

        <Moves />

        <section aria-labelledby="words-heading" className="w-full max-w-6xl mx-auto px-5 sm:px-8 pb-20">
          <h2 id="words-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            What counts as a word
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-400 text-base sm:text-lg text-pretty">
            Triebot plays from a list of {DICTIONARY_WORD_COUNT.toLocaleString('en-US')} English words, and every call is
            judged against it.
          </p>
          <RuleList items={WORD_RULES} />
        </section>

        <section aria-labelledby="match-heading" className="w-full max-w-6xl mx-auto px-5 sm:px-8 pb-24">
          <h2 id="match-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
            Winning a match
          </h2>
          <RuleList items={MATCH_RULES} wide />
          <Link href="/lobby" className={`${linkPrimary} mt-12`}>
            Start a match <ArrowRight aria-hidden size={20} />
          </Link>
        </section>
      </main>
    </div>
  );
}
