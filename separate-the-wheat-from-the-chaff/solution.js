function wheatFromChaff(arr) {
  const result = [...arr];
  
  // find where the leading negatives end
  let left = 0;
  while (left < result.length && result[left] < 0) {
    left++;
  }
  
  // start from the end for misplaced negatives
  let right = result.length - 1;
  
  // swap misplaced positives with misplaced negatives
  while (left < right) {
    // skip positives from the right (correctly placed)
    while (right > left && result[right] > 0) {
      right--;
    }
    
    // skip negatives from the left (correctly placed)
    while (left < right && result[left] < 0) {
      left++;
    }
    
    // swap the misplaced elements
    if (left < right) {
      [result[left], result[right]] = [result[right], result[left]];
      left++;
      right--;
    }
  }
  
  return result;
}