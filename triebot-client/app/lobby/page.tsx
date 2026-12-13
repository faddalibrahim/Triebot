"use client"

import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Bot, User, Clock, Hash, Globe, Trophy, Lock } from "lucide-react"
import { useGameStore } from "@/store/use-game-store"
import { 
  DIFFICULTY_EASY, 
  DIFFICULTY_MEDIUM, 
  DIFFICULTY_HARD, 
  THEME_DEFAULT, 
  THEME_COUNTRIES, 
  THEME_ANIMALS, 
  THEME_CAPITALS,
  MODE_TRIEBOT,
  MODE_MULTIPLAYER
} from "@/lib/constants"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"



const TIMER_PRESETS = [15, 30, 45, 60]

const DIFFICULTY_OPTIONS = [
  { id: DIFFICULTY_EASY, label: 'Easy', description: 'Friendly bot, shorter words', colorClass: 'text-neo-cyan border-neo-cyan/20 bg-neo-cyan/5 hover:border-neo-cyan/40' },
  { id: DIFFICULTY_MEDIUM, label: 'Medium', description: 'Standard rules, fair match', colorClass: 'text-neo-purple border-neo-purple/20 bg-neo-purple/5 hover:border-neo-purple/40' },
  { id: DIFFICULTY_HARD, label: 'Hard', description: 'Master AI, no mercy', colorClass: 'text-neo-red border-neo-red/20 bg-neo-red/5 hover:border-neo-red/40' },
] as const

export default function LobbyPage() {
  const router = useRouter()
  const { matchConfig, setMatchConfig, startGame } = useGameStore()

  const handleStartMatch = () => {
    startGame()
    router.push("/play")
  }

  return (
    <div className="min-h-screen bg-neo-bg text-foreground p-4 md:p-8 selection:bg-neo-purple/30">
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 h-10 px-3 -ml-3 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
            <ArrowLeft size={18} aria-hidden /> Home
          </Link>
          <h1 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neo-cyan to-neo-purple">New match</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Identity Hub */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-neo-surface border-white/5 ring-0 overflow-visible">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <User className="text-neo-cyan w-5 h-5" aria-hidden /> You
                </CardTitle>
                <CardDescription className="text-zinc-400">Shown on the scoreboard during the match</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="player-name" className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Your name</label>
                  <Input 
                    id="player-name"
                    maxLength={20}
                    placeholder="Your name" 
                    className="bg-black/40 border-white/10 h-10 text-white focus:border-neo-cyan/50 transition-colors"
                    value={matchConfig.playerName}
                    onChange={(e) => setMatchConfig({ playerName: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#0a0a0b] border-white/5 border-dashed relative overflow-hidden hidden lg:block">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Trophy size={80} />
              </div>
              <CardContent className="pt-6">
                <p className="text-xs text-zinc-400 italic">&ldquo;In Ghost, every letter counts. Don&apos;t be the one to finish the word, but always be ready to call a bluff.&rdquo;</p>
              </CardContent>
            </Card>
          </div>

          {/* Configuration Arena */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-neo-surface border-white/5 ring-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Globe className="text-neo-purple w-5 h-5" aria-hidden /> Match settings
                </CardTitle>
                <CardDescription className="text-zinc-400">Defaults are a fair first game</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                
                {/* Mode Selector */}
                <div className="space-y-4">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Game mode</span>
                    <Tabs 
                      defaultValue={matchConfig.mode} 
                      className="w-full"
                      onValueChange={(v) => v && setMatchConfig({ mode: v as any })}
                    >
                      <TabsList className="grid w-full grid-cols-2 h-12 bg-black/40 border-white/5 p-1 rounded-xl">
                        <TabsTrigger 
                          value={MODE_TRIEBOT} 
                          className="rounded-lg data-active:bg-neo-cyan/10 data-active:text-neo-cyan transition-colors"
                        >
                          <Bot className="w-4 h-4 mr-2" /> Vs Triebot
                        </TabsTrigger>
                    <TabsTrigger 
                      value={MODE_MULTIPLAYER} 
                      disabled
                      className="rounded-lg text-zinc-500 data-disabled:opacity-100 data-disabled:cursor-not-allowed gap-2"
                    >
                      <User className="w-4 h-4" aria-hidden /> Vs a friend
                      <span className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400">Soon</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              {/* Difficulty Selection */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Triebot difficulty</span>
                <div className="grid grid-cols-3 gap-2">
                  {DIFFICULTY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={matchConfig.difficulty === opt.id}
                      onClick={() => setMatchConfig({ difficulty: opt.id })}
                      className={`flex items-center justify-center h-10 rounded-xl border-2 transition-[color,background-color,border-color,box-shadow] duration-150 group ${
                        matchConfig.difficulty === opt.id 
                          ? opt.id === DIFFICULTY_EASY ? 'border-neo-cyan bg-neo-cyan/10 text-neo-cyan ring-4 ring-neo-cyan/5' :
                            opt.id === DIFFICULTY_MEDIUM ? 'border-neo-purple bg-neo-purple/10 text-neo-purple ring-4 ring-neo-purple/5' :
                            'border-neo-red bg-neo-red/10 text-neo-red ring-4 ring-neo-red/5'
                          : 'border-white/5 bg-black/20 text-zinc-500 hover:border-white/10'
                      }`}
                    >
                      <span className="font-black uppercase italic tracking-widest text-[10px] sm:text-xs">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-zinc-400" aria-live="polite">
                  {DIFFICULTY_OPTIONS.find((o) => o.id === matchConfig.difficulty)?.description}
                </p>
              </div>
  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Round Selection */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-zinc-400">
                        <Hash size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Rounds</span>
                      </div>
                      <Select 
                        value={String(matchConfig.rounds)} 
                        onValueChange={(v) => v && setMatchConfig({ rounds: parseInt(v) })}
                      >
                        <SelectTrigger className="bg-black/40 border-transparent h-10 w-full rounded-xl text-white">
                          <SelectValue placeholder="Best of..." />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-white/5 text-white rounded-xl">
                          <SelectItem value="1">1 Round (Sudden Death)</SelectItem>
                          <SelectItem value="3">3 Rounds (Match)</SelectItem>
                          <SelectItem value="5">5 Rounds (Standard)</SelectItem>
                          <SelectItem value="7">7 Rounds (Extended)</SelectItem>
                          <SelectItem value="9">9 Rounds (Championship)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
  
                    {/* Timer Presets */}
                    <div className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Clock size={16} />
                          <span className="text-xs font-bold uppercase tracking-wider">Turn timer</span>
                        </div>
                        <p className="text-xs text-zinc-400">Run out of time and you lose the round</p>
                      </div>
                      <RadioGroup 
                        className="flex flex-wrap gap-2"
                        value={String(matchConfig.timeLimit)}
                        onValueChange={(v) => v && setMatchConfig({ timeLimit: parseInt(v) })}
                      >
                      {TIMER_PRESETS.map((t) => (
                        <div key={t} className="flex-1 min-w-[60px]">
                          <RadioGroupItem value={String(t)} id={`t-${t}`} className="peer sr-only" />
                          <label 
                            htmlFor={`t-${t}`}
                            className={`flex flex-col items-center justify-center h-10 rounded-xl border-2 cursor-pointer transition-[color,background-color,border-color,box-shadow] duration-150 text-sm leading-none ${
                              matchConfig.timeLimit === t 
                                ? 'border-neo-cyan bg-neo-cyan/10 text-neo-cyan ring-4 ring-neo-cyan/5' 
                                : 'border-white/5 bg-black/20 text-zinc-500 hover:border-white/20'
                            }`}
                          >
                            {t}s
                          </label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>

                {/* Themes Slider/Selector */}
                <div className="pt-4 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">Word list</h4>
                      <p className="text-xs text-zinc-400">Which words count during the match</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { label: 'Any word', value: THEME_DEFAULT, locked: false },
                      { label: 'Countries', value: THEME_COUNTRIES, locked: false },
                      { label: 'Animals', value: THEME_ANIMALS, locked: true },
                      { label: 'Capitals', value: THEME_CAPITALS, locked: true },
                    ].map(theme => {
                      const isSelected = matchConfig.theme === theme.value;
                      return (
                        <button
                          key={theme.value}
                          type="button"
                          aria-pressed={isSelected}
                          disabled={theme.locked}
                          onClick={() => !theme.locked && setMatchConfig({ theme: theme.value })}
                          className={`relative px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest border transition-[color,background-color,border-color,box-shadow] duration-150 ${
                            theme.locked
                              ? 'bg-black/10 border-dashed border-white/10 text-zinc-500 cursor-not-allowed'
                              : isSelected
                                ? 'bg-neo-purple/20 border-neo-purple text-neo-purple'
                                : 'bg-black/20 border-white/5 text-zinc-500 hover:border-white/10'
                          }`}
                        >
                          {theme.locked && (
                            <Lock size={10} className="inline-block mr-1 mb-0.5 opacity-60" />
                          )}
                          {theme.label}
                          {theme.locked && (
                            <span className="absolute -top-2 -right-2 bg-zinc-700 text-zinc-400 text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded-full border border-white/5">
                              Soon
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                onClick={handleStartMatch}
                className="w-full h-[60px] bg-neo-purple text-white font-black text-lg rounded-2xl shadow-[0_0_25px_rgba(124,97,255,0.3)] hover:shadow-[0_0_35px_rgba(124,97,255,0.5)] transition-[transform,box-shadow] duration-150 ease-out active:scale-[0.98] border-none uppercase tracking-wider"
              >
                Start match
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
