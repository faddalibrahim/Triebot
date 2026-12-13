import { buildGameTrie, buildCommonTrie, GameTheme, TrieNode } from './trie'
import { DIFFICULTY_EASY, DIFFICULTY_MEDIUM, DIFFICULTY_HARD, THEME_DEFAULT } from './constants'

export type Difficulty = typeof DIFFICULTY_EASY | typeof DIFFICULTY_MEDIUM | typeof DIFFICULTY_HARD

/**
 * Triebot is the AI opponent for the Ghost game.
 * It uses a Minimax-evaluated Trie to determine optimal (or sub-optimal) moves based on difficulty.
 *
 * On easy and medium with the default word list it aims for everyday words (data/common-words.json)
 * and never finishes an obscure word when it has another option, so its wins and its blunders are
 * ones a player can recognise. Hard plays the full dictionary perfectly. Calls are always judged
 * against the full dictionary.
 */
export class Triebot {
    difficulty: Difficulty
    theme: GameTheme
    private currentNode: TrieNode | null
    /** Same position in the common-word trie; null once the word leaves every common word. */
    private commonNode: TrieNode | null

    constructor(difficulty: Difficulty = DIFFICULTY_MEDIUM, theme: GameTheme = THEME_DEFAULT) {
        this.difficulty = difficulty
        this.theme = theme
        this.currentNode = buildGameTrie(this.theme).root
        this.commonNode = this.commonRoot()
    }

    private commonRoot(): TrieNode | null {
        return this.theme === THEME_DEFAULT ? buildCommonTrie().root : null
    }

    /**
     * Resets the bot's internal pointer back to the root of the Trie for a new game.
     * Automatically called if the theme is changed.
     */
    reset() {
        this.currentNode = buildGameTrie(this.theme).root
        this.commonNode = this.commonRoot()
    }

    setDifficulty(difficulty: Difficulty) {
        this.difficulty = difficulty
    }

    /**
     * Updates the bot's active dictionary theme, resetting the node pointer.
     */
    setTheme(theme: GameTheme) {
        this.theme = theme
        this.reset()
    }

    /**
     * Progresses the bot's internal tracking pointer to match a letter played in the game.
     * This must be called whenever the player OR the bot makes a valid move!
     * @param char A single alphabetical character string in lowercase.
     */
    receiveMove(char: string) {
        const lowerChar = char.toLowerCase()
        // Reaching an invalid state (a letter no word continues with) leaves the pointer null.
        this.currentNode = this.currentNode?.children.get(lowerChar) ?? null
        this.commonNode = this.commonNode?.children.get(lowerChar) ?? null
    }

    /**
     * Determines the best next letter for the bot to play in Ghost from its current state.
     * @returns A single character string for the next move, or null if no move is possible (game over).
     */
    getNextMove(): string | null {
        const node = this.currentNode
        // Unreachable state, or a word was already completed: the round should have ended.
        if (!node || node.endOfWord) return null

        const validMoves = Array.from(node.children.keys())
        if (validMoves.length === 0) return null

        if (this.difficulty === DIFFICULTY_HARD) {
            return this.pick(validMoves, c => node.children.get(c)!.isWinning)
        }

        // Easy and medium: finishing a common word is a fair blunder; finishing an obscure one is not.
        const common = this.commonNode
        const finishesObscureWord = (c: string) =>
            node.children.get(c)!.endOfWord && !common?.children.get(c)?.endOfWord

        // 1. Head for an everyday word while one is still reachable.
        if (common) {
            const commonMoves = Array.from(common.children.keys()).filter(c => node.children.has(c) && !finishesObscureWord(c))
            if (commonMoves.length > 0) {
                return this.pick(commonMoves, c => common.children.get(c)!.isWinning)
            }
        }

        // 2. Otherwise play from the full list, avoiding obscure words unless it has no choice.
        const fair = validMoves.filter(c => !finishesObscureWord(c))
        return this.pick(fair.length > 0 ? fair : validMoves, c => node.children.get(c)!.isWinning)
    }

    /**
     * Applies the difficulty to a set of legal letters.
     * @param nextPlayerWins whether the position after a letter is a win for the player who moves next
     */
    private pick(moves: string[], nextPlayerWins: (c: string) => boolean): string {
        const random = (from: string[]) => from[Math.floor(Math.random() * from.length)]
        // A move is "winning" if it leaves the next player in a losing position.
        const winningMoves = moves.filter(c => !nextPlayerWins(c))
        const losingMoves = moves.filter(c => nextPlayerWins(c))

        if (this.difficulty === DIFFICULTY_HARD) {
            // HARD: Always pick a guaranteed winning move if one exists.
            // If forced to lose, pick a random valid move to prolong the inevitable or hope the player blunders.
            return random(winningMoves.length > 0 ? winningMoves : moves)
        }

        if (this.difficulty === DIFFICULTY_MEDIUM) {
            // MEDIUM: 60% chance to pick a winning move if available, otherwise random.
            if (winningMoves.length > 0 && Math.random() < 0.6) return random(winningMoves)
            return random(moves)
        }

        // EASY: 70% chance to intentionally pick a LOSING move if one exists, otherwise random.
        if (losingMoves.length > 0 && Math.random() < 0.7) return random(losingMoves)
        return random(moves)
    }
}
