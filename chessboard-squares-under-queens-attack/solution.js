function squaresUnderQueenAttack(a, b) {
  let totalAttacks = 0;
  
  for (let r = 0; r < a; r++) {
    for (let c = 0; c < b; c++) {
      // horizontal attacks (same row)
      let attacks = b - 1;
      // vertical attacks (same column)
      attacks += a - 1;
      // diagonal attacks: up-left and down-right
      attacks += Math.min(r, c) + Math.min(a - 1 - r, b - 1 - c);
      // diagonal attacks: up-right and down-left
      attacks += Math.min(r, b - 1 - c) + Math.min(a - 1 - r, c);
      
      totalAttacks += attacks;
    }
  }
  
  return totalAttacks;
}