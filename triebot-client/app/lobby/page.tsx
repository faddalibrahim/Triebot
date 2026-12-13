"use client"

import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Bot, Users } from "lucide-react"
import { useGameStore } from "@/store/use-game-store"
import {
  DIFFICULTY_EASY,
  DIFFICULTY_MEDIUM,
  DIFFICULTY_HARD,
  THEME_DEFAULT,
  THEME_COUNTRIES,
  THEME_ANIMALS,
  THEME_CAPITALS,
  DICTIONARY_WORD_COUNT,
} from "@/lib/constants"
import { roundsCaption, matchSummary } from "@/lib/match-summary"
import { cn } from "@/lib/utils"
import { Wordmark } from "@/components/brand/wordmark"
import { OptionGroup, type Option } from "@/components/lobby/option-group"
import { linkPrimary } from "@/components/landing/link-styles"

type Difficulty = typeof DIFFICULTY_EASY | typeof DIFFICULTY_MEDIUM | typeof DIFFICULTY_HARD

// Descriptions match lib/triebot.ts: Easy often picks losing letters, Medium plays a
// winning letter about 60% of the time, Hard always does when one exists.
const DIFFICULTIES: { id: Difficulty; label: string; level: number; description: string }[] = [
  { id: DIFFICULTY_EASY, label: "Easy", level: 1, description: "Sticks to everyday words and often walks into losing letters. Good for learning." },
  { id: DIFFICULTY_MEDIUM, label: "Medium", level: 2, description: "Sticks to everyday words and plays the winning letter more often than not." },
  { id: DIFFICULTY_HARD, label: "Hard", level: 3, description: "Uses every word it knows, rare ones too, and always plays a winning letter when one exists." },
]

const ROUNDS = [1, 3, 5, 7, 9]
const TIMERS = [15, 30, 45, 60]

const THEMES: Option<string>[] = [
  { value: THEME_DEFAULT, label: <span className="font-bold">Any word</span>, sub: `${DICTIONARY_WORD_COUNT.toLocaleString("en-US")} words` },
  { value: THEME_COUNTRIES, label: <span className="font-bold">Countries</span>, sub: "Names of countries" },
  { value: THEME_ANIMALS, label: <span className="font-bold">Animals</span>, disabled: true, badge: "Soon" },
  { value: THEME_CAPITALS, label: <span className="font-bold">Capitals</span>, disabled: true, badge: "Soon" },
]

function LevelMeter({ level }: { level: number }) {
  return (
    <span aria-hidden className="flex gap-1">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn("h-2.5 w-5 rounded-sm", n <= level ? "bg-neo-purple" : "bg-white/10")}
        />
      ))}
    </span>
  )
}

export default function LobbyPage() {
  const router = useRouter()
  const { matchConfig, setMatchConfig, startGame } = useGameStore()

  const difficulty = DIFFICULTIES.find((d) => d.id === matchConfig.difficulty) ?? DIFFICULTIES[1]

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault()
    startGame()
    router.push("/play")
  }

  return (
    <div className="relative min-h-screen bg-neo-bg text-foreground selection:bg-neo-purple/30">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(124,97,255,0.12),transparent_70%)]"
      />

      <header className="relative w-full max-w-3xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        <Link href="/" aria-label="Triebot home">
          <Wordmark />
        </Link>
        <Link href="/rules" className="h-10 px-3 inline-flex items-center rounded-lg text-sm font-semibold text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
          Rules
        </Link>
      </header>

      <main id="main">
      <form onSubmit={handleStart} className="relative">
        <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 pt-6 pb-40 sm:pb-32">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">Set up your match</h1>
          <p className="mt-3 text-zinc-400 text-base sm:text-lg">The defaults make a fair first game. Change anything you like.</p>

          <div className="mt-10 divide-y divide-white/5 rounded-3xl border border-white/10 bg-neo-surface/50">
            {/* Name */}
            <section className="p-5 sm:p-7">
              <label htmlFor="player-name" className="text-sm font-bold text-white">Your name</label>
              <p className="mt-1 text-sm text-zinc-400">Shown on the scoreboard during the match.</p>
              <input
                id="player-name"
                type="text"
                spellCheck={false}
                maxLength={20}
                autoComplete="nickname"
                placeholder="Player 1"
                value={matchConfig.playerName}
                onChange={(e) => setMatchConfig({ playerName: e.target.value })}
                className="mt-4 w-full h-12 rounded-xl border border-white/10 bg-black/30 px-4 text-base text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neo-cyan/60 focus-visible:ring-4 focus-visible:ring-neo-cyan/20"
              />
            </section>

            {/* Opponent: only Triebot today */}
            <section className="p-5 sm:p-7">
              <OptionGroup
                legend="Opponent"
                name="mode"
                value="triebot"
                onChange={() => {}}
                accent="purple"
                columns="grid-cols-2"
                tileClassName="py-4"
                options={[
                  {
                    value: "triebot",
                    label: <span className="flex items-center gap-2 font-bold"><Bot aria-hidden size={18} className="text-neo-purple" /> Triebot</span>,
                  },
                  {
                    value: "friend",
                    label: <span className="flex items-center gap-2 font-bold"><Users aria-hidden size={18} /> A friend</span>,
                    disabled: true,
                    badge: "Soon",
                  },
                ]}
              />
            </section>

            {/* Difficulty */}
            <section className="p-5 sm:p-7">
              <OptionGroup
                legend="Triebot's difficulty"
                hint={difficulty.description}
                name="difficulty"
                accent="purple"
                value={matchConfig.difficulty as Difficulty}
                onChange={(v) => setMatchConfig({ difficulty: v })}
                tileClassName="py-4 gap-2.5"
                options={DIFFICULTIES.map((d) => ({
                  value: d.id,
                  label: (
                    <>
                      <LevelMeter level={d.level} />
                      <span className="font-bold">{d.label}</span>
                    </>
                  ),
                }))}
              />
            </section>

            {/* Rounds + timer */}
            <section className="p-5 sm:p-7 grid gap-8 md:grid-cols-2 md:gap-6">
              <OptionGroup
                legend="Rounds"
                hint={roundsCaption(matchConfig.rounds)}
                name="rounds"
                value={matchConfig.rounds}
                onChange={(v) => setMatchConfig({ rounds: v })}
                columns="grid-cols-5"
                tileClassName="h-12 px-0 text-lg font-black tabular-nums"
                options={ROUNDS.map((r) => ({ value: r, label: r }))}
              />
              <OptionGroup
                legend="Turn timer"
                hint="Run out of time and you lose the round."
                name="timer"
                value={matchConfig.timeLimit}
                onChange={(v) => setMatchConfig({ timeLimit: v })}
                columns="grid-cols-4"
                tileClassName="h-12 px-0 text-base font-bold tabular-nums"
                options={TIMERS.map((t) => ({ value: t, label: `${t}s` }))}
              />
            </section>

            {/* Word list */}
            <section className="p-5 sm:p-7">
              <OptionGroup
                legend="Word list"
                hint="Which words count during the match."
                name="theme"
                value={matchConfig.theme}
                onChange={(v) => setMatchConfig({ theme: v })}
                columns="grid-cols-2 sm:grid-cols-4"
                tileClassName="py-4"
                options={THEMES}
              />
            </section>
          </div>
        </div>

        {/* Sticky start bar: the summary and the one action that matters */}
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-neo-bg/85 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
          <div className="w-full max-w-3xl mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-6">
            <p className="flex-1 text-center sm:text-left text-sm text-zinc-400">
              <span className="hidden sm:inline"><span className="text-white font-semibold">{matchConfig.playerName || "Player 1"}</span> vs Triebot · </span>
              {matchSummary(matchConfig)}
            </p>
            <button type="submit" className={cn(linkPrimary, "w-full sm:w-auto")}>
              Start match <ArrowRight aria-hidden size={20} />
            </button>
          </div>
        </div>
      </form>
      </main>
    </div>
  )
}
