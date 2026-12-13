// Rules copy shared by the rules page and the in-game rules drawer.
// Only list what the game actually enforces.

export const WORD_RULES = [
  { title: '4 letters or more', body: 'Shorter words never count, so finishing CAT is safe.' },
  { title: 'No plurals', body: 'APPLE counts, APPLES does not.' },
  { title: 'No verb endings', body: 'WALK counts, WALKED and WALKING do not.' },
  { title: 'No names', body: 'With Any word, names of people, places and brands don\'t count. Rare words count too, and Triebot uses them on Hard.' },
] as const;

export const MATCH_RULES = [
  { title: 'Rounds', body: 'Play one round or a best of 3, 5, 7 or 9. The match ends as soon as one side has won more than half.' },
  { title: 'Turn timer', body: 'Run out of time on your turn and you lose the round.' },
  { title: 'Who starts', body: 'You start the first round. After that, whoever lost the last round starts the next.' },
] as const;
