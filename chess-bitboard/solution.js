class Bitboard {
  constructor(value = 0n) {
    this.bitboard = value;
  }

  test(sq) {
    return ((this.bitboard >> BigInt(sq)) & 1n) === 1n;
  }

  set(sq) {
    this.bitboard |= (1n << BigInt(sq));
  }

  clear(sq) {
    this.bitboard &= ~(1n << BigInt(sq));
  }

  pop() {
    let pos = 0;
    let temp = this.bitboard;
    while ((temp & 1n) === 0n) {
      temp >>= 1n;
      pos++;
    }
    this.bitboard &= this.bitboard - 1n;
    return pos;
  }

  count() {
    let count = 0;
    let bb = this.bitboard;
    while (bb > 0n) {
      bb &= bb - 1n;
      count++;
    }
    return count;
  }

  toString() {
    const lines = [];
    
    for (let rank = 8; rank >= 1; rank--) {
      let row = rank + ' | ';
      for (let file = 0; file < 8; file++) {
        const sq = (rank - 1) * 8 + file;
        row += this.test(sq) ? '1' : '.';
        if (file < 7) row += ' ';
      }
      lines.push(row);
    }
    
    lines.push('    ---------------');
    lines.push('    a b c d e f g h');
    
    return lines.join('\n');
  }
}