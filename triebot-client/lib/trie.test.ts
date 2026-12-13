import { describe, it, expect } from 'vitest'
import { Trie } from './trie'

describe('Trie', () => {
    it('should create an empty trie', () => {
        const trie = new Trie()
        expect(trie.root).toBeDefined()
        expect(trie.root.children.size).toBe(0)
    })

    it('should insert a word', () => {
        const trie = new Trie()
        expect(trie.root.children.size).toBe(0)
        trie.insert('hello')
        expect(trie.root.children.size).toBe(1)
        expect(trie.root.children.get('h')).toBeDefined()
    })
    
    it('should insert and search for a word', () => {
        const trie = new Trie()
        trie.insert('hello')
        expect(trie.search('hello')).toBe(true)
    })

    it('should not find a word that does not exist', () => {
        const trie = new Trie()
        trie.insert('hello')
        expect(trie.search('world')).toBe(false)
    })

    it('should find a prefix', () => {
        const trie = new Trie()
        trie.insert('hello')
        expect(trie.startsWith('hell')).toBe(true)
    })

    it('should not find a prefix that does not exist', () => {
        const trie = new Trie()
        trie.insert('hello')
        expect(trie.startsWith('helloo')).toBe(false)
    })

    it('should handle inserting empty strings safely', () => {
        const trie = new Trie()
        trie.insert('')
        expect(trie.wordCount).toBe(0)
    })

    it('should not insert duplicates', () => {
        const trie = new Trie()
        trie.insert('test')
        trie.insert('test')
        expect(trie.wordCount).toBe(1)
    })

    it('should correctly compute winning states for Ghost', () => {
        const trie = new Trie()
        // Simple dictionary: "ant", "any"
        // 'a' -> 'n' -> 't' (end)
        //            -> 'y' (end)
        trie.insert('ant')
        trie.insert('any')
        
        trie.computeWinningStates()

        const aNode = trie.root.children.get('a')!
        const nNode = aNode.children.get('n')!
        const tNode = nNode.children.get('t')!

        expect(tNode.endOfWord).toBe(true)
        expect(tNode.isWinning).toBe(true) // Terminal nodes are winning for the person who didn't play the last letter
        
        // nNode has children t and y. Both children are winning for the NEXT player.
        // Therefore nNode is a LOST state for the current player.
        expect(nNode.isWinning).toBe(false) 

        // aNode has child 'n'. 'n' is a losing state for the next player.
        // Therefore aNode is a WINNING state for the current player.
        expect(aNode.isWinning).toBe(true)
    })
})