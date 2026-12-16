function bucketize(arr) {
  const freq = {};
  for (const num of arr) {
    freq[num] = (freq[num] || 0) + 1;
  }
  
  const result = Array(arr.length + 1).fill(null);
  
  for (const [num, count] of Object.entries(freq)) {
    if (!result[count]) {
      result[count] = [];
    }
    result[count].push(Number(num));
  }
  
  for (let i = 0; i < result.length; i++) {
    if (result[i] !== null) {
      result[i].sort((a, b) => a - b);
    }
  }
  
  return result;
}