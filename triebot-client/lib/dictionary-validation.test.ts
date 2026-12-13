import { describe, it, expect } from 'vitest';
import dictionary from '../data/dictionary.json';
import countries from '../data/countries.json';
import capitals from '../data/capitals.json';
import animals from '../data/animals.json';

describe('Dictionary Data Validation', () => {
  const testGhostRules = (wordList: string[], listName: string) => {
    it(`[${listName}] has an appropriate number of words`, () => {
      expect(wordList.length).toBeGreaterThan(0);
    });

    it(`[${listName}] contains no words shorter than 3 letters`, () => {
      const shortWords = wordList.filter(word => word.length < 3);
      expect(shortWords).toEqual([]); 
    });

    it(`[${listName}] contains no spaces`, () => {
      const wordsWithSpaces = wordList.filter(word => word.includes(' '));
      expect(wordsWithSpaces).toEqual([]);
    });

    it(`[${listName}] contains no hyphens or punctuation`, () => {
      const regex = /^[a-z]+$/; // Only allow lowercase letters a-z
      const invalidWords = wordList.filter(word => !regex.test(word));
      expect(invalidWords).toEqual([]);
    });

    it(`[${listName}] is strictly lowercase`, () => {
      const nonLowercaseWords = wordList.filter(word => word !== word.toLowerCase());
      expect(nonLowercaseWords).toEqual([]);
    });
    
    it(`[${listName}] has no duplicate entries`, () => {
      const uniqueWords = new Set(wordList);
      expect(uniqueWords.size).toBe(wordList.length);
    });
  };

  describe('Default Dictionary (dictionary.json)', () => {
    testGhostRules(dictionary, 'Default');
  });

  describe('Countries Dictionary (countries.json)', () => {
    testGhostRules(countries, 'Countries');
  });

  describe('Capitals Dictionary (capitals.json)', () => {
    testGhostRules(capitals, 'Capitals');
  });

  describe('Animals Dictionary (animals.json)', () => {
    testGhostRules(animals, 'Animals');
  });
});
