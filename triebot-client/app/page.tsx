import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/landing/hero";
import { Moves } from "@/components/landing/moves";
import { LetterTile } from "@/components/landing/letter-tile";
import { linkPrimary } from "@/components/landing/link-styles";

function Wordmark() {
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

export default function Home() {
  return (
    <div className="relative min-h-screen bg-neo-bg text-foreground selection:bg-neo-purple/30 overflow-x-hidden">
      {/* One soft light behind the hero instead of a busy pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(60%_50%_at_70%_30%,rgba(124,97,255,0.14),transparent_70%),radial-gradient(40%_40%_at_20%_20%,rgba(0,209,255,0.08),transparent_70%)]"
      />

      <header className="relative w-full max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link href="/" aria-label="Triebot home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2 text-sm font-semibold">
          <Link href="/rules" className="h-10 px-3 inline-flex items-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
            Rules
          </Link>
          <Link href="/lobby" className="h-10 px-4 inline-flex items-center rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors">
            Play
          </Link>
        </nav>
      </header>

      <main className="relative">
        <Hero />
        <Moves />

        <section className="w-full max-w-6xl mx-auto px-5 sm:px-8 pb-24 sm:pb-32">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-neo-purple/15 via-neo-surface/40 to-neo-cyan/10 px-6 py-14 sm:px-12 sm:py-20 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
              Think you can beat it?
            </h2>
            <p className="mt-4 text-zinc-400 text-base sm:text-lg">
              Pick a difficulty and a match length from one to nine rounds.
            </p>
            <Link href="/lobby" className={`${linkPrimary} mt-9`}>
              Start a match <ArrowRight aria-hidden size={20} />
            </Link>
          </div>
        </section>
      </main>

      <footer className="w-full max-w-6xl mx-auto px-5 sm:px-8 py-10 border-t border-white/5 flex flex-col sm:flex-row gap-4 items-center justify-between text-sm text-zinc-500">
        <Wordmark />
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/rules" className="hover:text-white transition-colors">Rules</Link>
          <Link href="/lobby" className="hover:text-white transition-colors">Play</Link>
        </nav>
      </footer>
    </div>
  );
}
