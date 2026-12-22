function sort(items) {
  function compare(a, b) {
    if (typeof a === 'number' && typeof b === 'number') {
      return a < b ? -1 : (a > b ? 1 : 0);
    }
    return String(a).localeCompare(String(b));
  }
  
  function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
      if (compare(left[i], right[j]) <= 0) {
        result.push(left[i++]);
      } else {
        result.push(right[j++]);
      }
    }
    
    return result.concat(left.slice(i), right.slice(j));
  }
  
  function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
  }
  
  return mergeSort(items);
}