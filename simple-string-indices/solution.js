function solve(s, idx) {
  if (s[idx] !== '(') {
    return -1;
  }
  
  let depth = 0;
  for (let i = idx; i < s.length; i++) {
    if (s[i] === '(') {
      depth++;
    } else if (s[i] === ')') {
      depth--;
      if (depth === 0) {
        return i;
      }
    }
  }
  
  return -1;
}