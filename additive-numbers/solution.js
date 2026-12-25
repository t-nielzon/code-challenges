function findAdditiveNumbers(num) {
  function addStrings(num1, num2) {
    let result = '';
    let carry = 0;
    let i = num1.length - 1;
    let j = num2.length - 1;
    
    while (i >= 0 || j >= 0 || carry) {
      const digit1 = i >= 0 ? parseInt(num1[i]) : 0;
      const digit2 = j >= 0 ? parseInt(num2[j]) : 0;
      const sum = digit1 + digit2 + carry;
      result = (sum % 10) + result;
      carry = Math.floor(sum / 10);
      i--;
      j--;
    }
    
    return result;
  }
  
  function isAdditive(i, j) {
    let num1 = num.substring(0, i);
    let num2 = num.substring(i, i + j);
    let start = i + j;
    
    const sequence = [num1, num2];
    
    while (start < num.length) {
      const sum = addStrings(num1, num2);
      
      if (sum[0] === '0' && sum.length > 1) {
        return null;
      }
      
      if (!num.startsWith(sum, start)) {
        return null;
      }
      
      sequence.push(sum);
      num1 = num2;
      num2 = sum;
      start += sum.length;
    }
    
    return sequence;
  }
  
  const n = num.length;
  
  for (let i = 1; i <= n / 2; i++) {
    if (num[0] === '0' && i > 1) break;
    
    for (let j = 1; i + j < n; j++) {
      if (num[i] === '0' && j > 1) break;
      
      const result = isAdditive(i, j);
      if (result) {
        return result;
      }
    }
  }
  
  return [];
}