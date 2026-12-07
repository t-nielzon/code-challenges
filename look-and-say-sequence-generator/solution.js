function lookAndSay(str, n) {
  let current = str;
  
  for (let i = 1; i < n; i++) {
    let next = '';
    let j = 0;
    
    while (j < current.length) {
      let char = current[j];
      let count = 1;
      
      while (j + count < current.length && current[j + count] === char) {
        count++;
      }
      
      next += count + char;
      j += count;
    }
    
    current = next;
  }
  
  return current;
}