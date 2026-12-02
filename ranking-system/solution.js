function rankPoints(array) {
  const indexed = array.map((val, idx) => [val, idx]);
  indexed.sort((a, b) => b[0] - a[0]);
  
  const result = new Array(array.length);
  indexed.forEach((item, rank) => {
    result[item[1]] = rank + 1;
  });
  
  return result;
}