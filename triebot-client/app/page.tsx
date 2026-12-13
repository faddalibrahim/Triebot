import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/landing/hero";
import { Moves } from "@/components/landing/moves";
import { Wordmark } from "@/components/brand/wordmark";
import { SiteHeader } from "@/components/brand/site-header";
import { linkPrimary } from "@/components/landing/link-styles";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="relative min-h-screen bg-neo-bg text-foreground selection:bg-neo-purple/30 overflow-x-hidden">
      {/* One soft light behind the hero instead of a busy pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-[radial-gradient(60%_50%_at_70%_30%,rgba(124,97,255,0.14),transparent_70%),radial-gradient(40%_40%_at_20%_20%,rgba(0,209,255,0.08),transparent_70%)]"
      />

      <SiteHeader />

      <main id="main" className="relative">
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
