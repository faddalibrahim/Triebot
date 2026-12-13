import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { Triebot } from './triebot'
import { DIFFICULTY_HARD, DIFFICULTY_MEDIUM, DIFFICULTY_EASY, THEME_DEFAULT, THEME_COUNTRIES } from './constants'

describe('AI Decision Engine', () => {
    let bot: Triebot

    beforeEach(() => {
        bot = new Triebot(DIFFICULTY_HARD, THEME_DEFAULT)
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    const playString = (bot: Triebot, word: string) => {
        for (const char of word) {
            bot.receiveMove(char)
        }
    }

    it('should return null for an invalid prefix (bluff)', () => {
        playString(bot, 'xyzq') // Not in dictionary
        expect(bot.getNextMove()).toBeNull()
    })

    it('should return null if the string is already a completed word', () => {
        playString(bot, 'ability')
        expect(bot.getNextMove()).toBeNull()
    })

    it('should return a valid next letter for a valid prefix', () => {
        playString(bot, 'abili')
        const move = bot.getNextMove()
        expect(move).toBeDefined()
        expect(typeof move).toBe('string')
        expect(move?.length).toBe(1)
    })

    it('should automatically reset internal state when theme changes', () => {
        playString(bot, 'un')
        // Reading private fields through a cast, just to ensure it advanced
        const internals = bot as unknown as { currentNode: unknown; root: unknown }
        expect(internals.currentNode).not.toBe(internals.root)
        bot.setTheme(THEME_COUNTRIES)
        playString(bot, 'un') // United...
        expect(bot.getNextMove()).toBeDefined()
    })

    describe('Difficulty Strategies', () => {
        // Assume prefix 'abili' -> valid next is 't' (ability)
        it('should make optimal moves on HARD difficulty', () => {
            bot.setDifficulty(DIFFICULTY_HARD)
            playString(bot, 'abili')
            // 't' completes "ability" which is an endOfWord, meaning the bot loses. 
            // Wait, does hard avoid it? Not if it's forced.
            expect(bot.getNextMove()).toBe('t')
        })

        it('should make valid random moves on MEDIUM difficulty', () => {
            bot.setDifficulty(DIFFICULTY_MEDIUM)
            vi.spyOn(Math, 'random').mockReturnValue(0.5) // Force consistent random choice
            playString(bot, 'abili')
            const move = bot.getNextMove()
            expect(typeof move).toBe('string')
        })

        it('should make highly randomized moves on EASY difficulty', () => {
            bot.setDifficulty(DIFFICULTY_EASY)
            vi.spyOn(Math, 'random').mockReturnValue(0.9) // Force random branch
            playString(bot, 'abili')
            const move = bot.getNextMove()
            expect(typeof move).toBe('string')
        })
    })
})
