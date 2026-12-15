function divisibilityBy13(n) {
  const sequence = [1, 10, 9, 12, 3, 4];
  
  let prev;
  while (prev !== n) {
    prev = n;
    const digits = n.toString().split('').reverse().map(Number);
    
    n = 0;
    digits.forEach((digit, index) => {
      n += digit * sequence[index % sequence.length];
    });
  }
  
  return n;
}