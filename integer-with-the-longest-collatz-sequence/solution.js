function longestCollatz(arr) {
  let maxLength = 0;
  let result = arr[0];
  
  for (let num of arr) {
    let length = 0;
    let n = num;
    while (n !== 1) {
      n = n % 2 === 0 ? n / 2 : 3 * n + 1;
      length++;
    }
    if (length > maxLength) {
      maxLength = length;
      result = num;
    }
  }
  
  return result;
}