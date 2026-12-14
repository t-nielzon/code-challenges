function clockPatience(cards) {
  const piles = Array.from({ length: 13 }, () => []);
  
  // Deal cards: position = (index + 1) % 13 maps 1st->1, 2nd->2, ..., 13th->0, 14th->1, etc
  cards.forEach((card, index) => {
    const pileIndex = (index + 1) % 13;
    piles[pileIndex].push(card);
  });
  
  const cardToPosition = {
    'A': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7,
    '8': 8, '9': 9, '10': 10, 'J': 11, 'Q': 12, 'K': 0
  };
  
  let currentPosition = 0;
  let kingCount = 0;
  
  while (true) {
    if (piles[currentPosition].length === 0) break;
    
    const card = piles[currentPosition].pop();
    
    if (card === 'K') {
      kingCount++;
      if (kingCount === 4) break;
    }
    
    currentPosition = cardToPosition[card];
  }
  
  return piles.reduce((sum, pile) => sum + pile.length, 0);
}