function lookAndSay(n) {
  const str = String(n);
  let result = '';
  let i = 0;
  
  while (i < str.length) {
    const digit = str[i];
    let count = 1;
    
    while (i + count < str.length && str[i + count] === digit) {
      count++;
    }
    
    result += count + digit;
    i += count;
  }
  
  return parseInt(result);
}