function encode(cards) {
  const rankMap = {
    'A': 0, '2': 1, '3': 2, '4': 3, '5': 4, '6': 5, '7': 6, '8': 7, '9': 8, 'T': 9, 'J': 10, 'Q': 11, 'K': 12
  };
  
  const suitMap = {
    'c': 0, 'd': 1, 'h': 2, 's': 3
  };
  
  const codes = cards.map(card => {
    const rank = card[0];
    const suit = card[1];
    return suitMap[suit] * 13 + rankMap[rank];
  });
  
  return codes.sort((a, b) => a - b);
}

function decode(codes) {
  const rankMap = ['A', '2', '3', '4', '5', '6', '7', '8', '9', 'T', 'J', 'Q', 'K'];
  const suitMap = ['c', 'd', 'h', 's'];
  
  return codes.map(code => {
    const suit = Math.floor(code / 13);
    const rank = code % 13;
    return rankMap[rank] + suitMap[suit];
  });
}