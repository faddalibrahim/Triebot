"use client"

import { useEffect, useEffectEvent, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { GameHeader } from '@/components/game/game-header';
import { TurnIndicator } from '@/components/game/turn-indicator';
import { WordFragment } from '@/components/game/word-fragment';
import { ActionControls } from '@/components/game/action-controls';
import { GameKeyboard } from '@/components/game/game-keyboard';
import { RoundResultDialog } from '@/components/game/round-result-dialog';
import { useSoundEffects } from '@/hooks/use-sound-effects';
import { usePhysicalKeyboard } from '@/hooks/use-physical-keyboard';
import { useStoreHydrated } from '@/hooks/use-store-hydrated';
import { challengeAvailability, canForfeit } from '@/lib/play-input';
import { isMatchDecided } from '@/lib/match-summary';
import { ConfettiOverlay } from '@/components/game/confetti-overlay';
import { useGameStore } from '@/store/use-game-store';
import { buildGameTrie, buildCommonTrie, GameTheme } from '@/lib/trie';
import { Triebot, Difficulty } from '@/lib/triebot';
import { PLAYING, ENDED, THEME_DEFAULT, OWNER_PLAYER, OWNER_BOT, CHALLENGE_TIMEOUT, CHALLENGE_WORD, CHALLENGE_BLUFF } from '@/lib/constants';

export default function PlayPage() {
  const router = useRouter();
  const hasHydrated = useStoreHydrated();
  const botRef = useRef<Triebot | null>(null);

  const { playMoveSound, playBotMoveSound, playSuccessSound, playErrorSound } = useSoundEffects();
  
  const {
    moves,
    showConfetti,
    gameState,
    isPlayerTurn,
    addMove,
    toggleTurn,
    tickTimer,
    setShowConfetti,
    resetGame,
    nextRound,
    timeLeft,
    roundWinners,
    totalRounds,
    recordRoundResult,
    roundResult,
    startGame,
    matchConfig,
  } = useGameStore();

  // Game guard. The match lives in localStorage, so the server can't redirect for us:
  // this has to wait until the saved state is read on the client.
  useEffect(() => {
    if (hasHydrated && gameState !== PLAYING && gameState !== ENDED) {
      router.replace('/lobby');
    }
  }, [hasHydrated, gameState, router]);

  // Derived State
  const currentWord = moves.map(m => m.letter).join('');

  /**
   * Triebot's pointer, rebuilt from the move list right before it plays.
   * Replaying a word of at most ~28 letters is a handful of map lookups, and it can never
   * drift from the board: not after a reload, a new round or a new match.
   */
  const botAt = (letters: string[]) => {
    const difficulty = matchConfig.difficulty as Difficulty;
    const theme = matchConfig.theme as GameTheme;
    if (!botRef.current) botRef.current = new Triebot(difficulty, theme);
    const bot = botRef.current;
    bot.setDifficulty(difficulty);
    bot.setTheme(theme); // also resets the pointer
    letters.forEach(l => bot.receiveMove(l));
    return bot;
  };

  // Timer Effect
  useEffect(() => {
    if (gameState !== PLAYING || roundResult?.show) return;
    
    if (timeLeft <= 0) {
      if (isPlayerTurn) {
        playErrorSound();
        recordRoundResult(OWNER_BOT, CHALLENGE_TIMEOUT);
      } else {
        playSuccessSound();
        recordRoundResult(OWNER_PLAYER, CHALLENGE_TIMEOUT);
      }
      return;
    }

    const timer = setInterval(() => {
      tickTimer();
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, timeLeft, isPlayerTurn, roundResult?.show, tickTimer, playErrorSound, playSuccessSound, recordRoundResult]);

  const handleBluffCall = (initiator: typeof OWNER_PLAYER | typeof OWNER_BOT = OWNER_PLAYER) => {
    if (roundResult?.show || moves.length === 0) return;
    
    const trie = buildGameTrie(matchConfig.theme as GameTheme);
    const isValidPrefix = trie.startsWith(currentWord);

    // If initiator calls bluff, they win IF the current string is NOT a valid prefix.
    const initiatorWins = !isValidPrefix;
    const winner = initiatorWins ? initiator : (initiator === OWNER_PLAYER ? OWNER_BOT : OWNER_PLAYER);
    
    // Find the word the Triebot was pursuing if it wasn't bluffing!
    // Name an everyday word when one fits, so the explanation is a word the player knows.
    const commonSolution = matchConfig.theme === THEME_DEFAULT ? buildCommonTrie().getRandomWordWithPrefix(currentWord) : null;
    const solution = isValidPrefix ? commonSolution || trie.getRandomWordWithPrefix(currentWord) || undefined : undefined;
    
    if (winner === OWNER_PLAYER) {
      playSuccessSound();
      setShowConfetti(true);
    } else {
      playErrorSound();
    }
    
    recordRoundResult(winner, CHALLENGE_BLUFF, initiator, solution);
  };

  const handleWordCall = (initiator: typeof OWNER_PLAYER | typeof OWNER_BOT = OWNER_PLAYER) => {
    if (roundResult?.show || moves.length === 0) return;
    
    const trie = buildGameTrie(matchConfig.theme as GameTheme);
    const isCompletedWord = currentWord.length >= 4 && trie.search(currentWord);

    // If initiator calls word, they win IF the current string IS a completed dictionary word.
    const initiatorWins = isCompletedWord;
    const winner = initiatorWins ? initiator : (initiator === OWNER_PLAYER ? OWNER_BOT : OWNER_PLAYER);

    if (winner === OWNER_PLAYER) {
      playSuccessSound();
      setShowConfetti(true);
    } else {
      playErrorSound();
    }

    recordRoundResult(winner, CHALLENGE_WORD, initiator);
  };

  // Triebot's turn. An effect event always sees the latest state, so the thinking delay
  // isn't restarted every time the timer re-renders the page.
  const playBotTurn = useEffectEvent(() => {
    const latestState = useGameStore.getState();
    if (latestState.gameState !== PLAYING || latestState.roundResult?.show || latestState.isPlayerTurn) return;

    const trie = buildGameTrie(matchConfig.theme as GameTheme);

    // 1. Did the human complete a word? Bot instantly catches them!
    if (currentWord.length >= 4 && trie.search(currentWord)) {
      handleWordCall(OWNER_BOT);
      return;
    }

    // 2. Did the human play an invalid prefix? Bot instantly calls bluff!
    if (!trie.startsWith(currentWord)) {
      handleBluffCall(OWNER_BOT);
      return;
    }

    // 3. Game continues, calculate next optimal move
    const nextChar = botAt(latestState.moves.map(m => m.letter)).getNextMove();
    
    if (nextChar) {
      addMove({ letter: nextChar, owner: OWNER_BOT });
      playBotMoveSound();
      toggleTurn();
    } else {
      // If the bot genuinely has no valid moves left in the dictionary (cornered)
      // it must resign by making a random invalid letter or forcing a bluff.
      // For Ghost, if it can't play, the word is effectively trapped.
      // We will bluff as a fallback.
      handleBluffCall(OWNER_BOT);
    }
  });

  const botToMove = hasHydrated && gameState === PLAYING && !isPlayerTurn && !roundResult?.show;
  useEffect(() => {
    if (!botToMove) return;
    // Small delay to simulate "thinking": between 1.0s and 1.8s
    const botThinkingTimeout = setTimeout(playBotTurn, 1000 + Math.random() * 800);
    return () => clearTimeout(botThinkingTimeout);
  }, [botToMove, moves.length]);

  const handleKeyPress = (key: string) => {
    // Read the store, not render values: two keys pressed in the same frame must not both land.
    const latest = useGameStore.getState();
    if (!latest.isPlayerTurn || latest.roundResult?.show || latest.gameState !== PLAYING) return;
    
    addMove({ letter: key, owner: OWNER_PLAYER });
    playMoveSound();
    toggleTurn();
  };

  usePhysicalKeyboard(handleKeyPress);

  const roundOver = !!roundResult?.show;
  const challenges = challengeAvailability({ fragmentLength: moves.length, isPlayerTurn, roundOver });

  const handleForfeit = () => {
    playErrorSound();
    resetGame();
    router.push('/lobby');
  };

  if (!hasHydrated) {
    return (
      <div className="h-screen w-full bg-neo-bg flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neo-cyan/20 border-t-neo-cyan rounded-full animate-spin" />
      </div>
    );
  }


  if (gameState !== PLAYING && gameState !== ENDED) {
    return (
      <div className="h-screen w-full bg-neo-bg flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-neo-cyan/20 border-t-neo-cyan rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-[100dvh] w-full bg-neo-bg text-foreground flex flex-col relative overflow-hidden selection:bg-neo-purple/30">
      <ConfettiOverlay trigger={showConfetti} onComplete={() => setShowConfetti(false)} />
      
      <GameHeader />

      <h1 className="sr-only">Match against Triebot</h1>

      <main id="main" className="flex-1 min-h-0 overflow-y-auto flex flex-col items-center px-4 sm:px-6 py-3 w-full max-w-3xl mx-auto relative z-10">
        {/* Auto margins centre the word but, unlike justify-center, never push overflow off the top. */}
        <div className="my-auto w-full flex flex-col items-center">
          <TurnIndicator />
          <WordFragment />
        </div>
      </main>

      <footer className="w-full max-w-3xl flex-none mx-auto px-3 sm:px-6 pt-2 pb-[max(1rem,env(safe-area-inset-bottom))] sm:pb-8 relative z-10">
        <ActionControls
          bluff={challenges.bluff}
          word={challenges.word}
          forfeitEnabled={canForfeit({ roundOver })}
          onCallBluff={() => handleBluffCall()}
          onCallWord={() => handleWordCall()}
          onForfeit={handleForfeit}
        />
        <GameKeyboard onKeyPress={handleKeyPress} disabled={!isPlayerTurn || roundOver} />
      </footer>

      <RoundResultDialog
        onNext={() => (isMatchDecided(roundWinners, totalRounds) ? startGame() : nextRound())}
        onExit={() => {
          resetGame();
          router.push('/lobby');
        }}
      />
    </div>
  );
}
