function solve(sums) {
  const len = sums.length;
  const n = (1 + Math.sqrt(1 + 8 * len)) / 2;
  
  if (!Number.isInteger(n)) return null;
  
  for (let d0 = 0; d0 <= 9; d0++) {
    const digits = [d0];
    let valid = true;
    
    // extract remaining digits from first n-1 sums
    for (let i = 1; i < n; i++) {
      const digit = sums[i - 1] - d0;
      if (digit < 0 || digit > 9) {
        valid = false;
        break;
      }
      digits.push(digit);
    }
    
    if (!valid) continue;
    
    // verify all pairwise sums match
    let sumIndex = 0;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (digits[i] + digits[j] !== sums[sumIndex]) {
          valid = false;
          break;
        }
        sumIndex++;
      }
      if (!valid) break;
    }
    
    if (valid) {
      return parseInt(digits.join(''));
    }
  }
  
  return null;
}