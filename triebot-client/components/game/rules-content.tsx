import React from 'react';
import { DrawerHeader, DrawerTitle, DrawerDescription } from '@/components/ui/drawer';
import { WORD_RULES, MATCH_RULES } from '@/lib/rules-copy';

const MOVES = [
  { title: 'Add a letter', body: 'Your letter must still lead to a real word, without finishing one.', accent: 'border-l-neo-cyan' },
  { title: 'Bluff Call', body: 'No word starts like this? Call it right after Triebot plays and you win the round.', accent: 'border-l-neo-cyan' },
  { title: 'Word Call', body: 'Triebot just finished a word of 4+ letters? Call it and the round is yours.', accent: 'border-l-neo-purple' },
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-zinc-500 mb-3">{title}</h2>
      {children}
    </section>
  );
}

export const RulesContent: React.FC = () => {
  return (
    <div className="mx-auto w-full max-w-2xl px-6">
      <DrawerHeader>
        <DrawerTitle className="text-2xl sm:text-3xl font-extrabold text-white text-center pt-2">How to play</DrawerTitle>
        <DrawerDescription className="text-center text-zinc-400 text-base mb-4">
          Take turns adding letters. Don&apos;t be the one to finish a word.
        </DrawerDescription>
      </DrawerHeader>

      <div className="grid gap-7 overflow-y-auto overscroll-contain max-h-[55vh] pb-8 pr-1">
        <Section title="On your turn">
          <ul className="space-y-2">
            {MOVES.map((m) => (
              <li key={m.title} className={`rounded-xl border border-white/5 border-l-2 ${m.accent} bg-neo-surface/40 p-4`}>
                <p className="font-bold text-white">{m.title}</p>
                <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="What counts as a word">
          <ul className="grid sm:grid-cols-2 gap-2">
            {WORD_RULES.map((r) => (
              <li key={r.title} className="rounded-xl border border-white/5 bg-neo-surface/40 p-4">
                <p className="font-bold text-white text-sm">{r.title}</p>
                <p className="mt-1 text-sm text-zinc-400">{r.body}</p>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Winning a match">
          <ul className="grid gap-2">
            {MATCH_RULES.map((r) => (
              <li key={r.title} className="text-sm text-zinc-400">
                <span className="font-bold text-white">{r.title}.</span> {r.body}
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
};
