function lastDigit(a, b) {
  if (b === 0n) return 1n;
  if (a === 0n) return 0n;
  
  const lastDigitA = a % 10n;
  
  // last digits follow predictable cycles based on the digit 0-9
  const cycles = {
    0n: [0n],
    1n: [1n],
    2n: [2n, 4n, 8n, 6n],
    3n: [3n, 9n, 7n, 1n],
    4n: [4n, 6n],
    5n: [5n],
    6n: [6n],
    7n: [7n, 9n, 3n, 1n],
    8n: [8n, 4n, 2n, 6n],
    9n: [9n, 1n]
  };
  
  const cycle = cycles[lastDigitA];
  const position = Number((b - 1n) % BigInt(cycle.length));
  return cycle[position];
}