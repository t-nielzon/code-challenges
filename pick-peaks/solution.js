function pickPeaks(arr) {
  const pos = [];
  const peaks = [];
  
  for (let i = 1; i < arr.length - 1; i++) {
    // skip if not greater than left neighbor
    if (arr[i] <= arr[i - 1]) {
      continue;
    }
    
    // find the first different value to the right
    let j = i + 1;
    while (j < arr.length && arr[j] === arr[i]) {
      j++;
    }
    
    // if there's a right value and it's less than current, we have a peak
    if (j < arr.length && arr[j] < arr[i]) {
      pos.push(i);
      peaks.push(arr[i]);
    }
  }
  
  return { pos, peaks };
}