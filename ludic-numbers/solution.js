// solution.js
function sumLudic(n) {
  const ludic = [1];
  let array = Array.from({length: 200000}, (_, i) => i + 2);
  
  while (ludic.length < n && array.length > 0) {
    const first = array.shift();
    ludic.push(first);
    
    const newArray = [];
    for (let i = 0; i < array.length; i++) {
      if ((i + 1) % first !== 0) {
        newArray.push(array[i]);
      }
    }
    array = newArray;
  }
  
  return ludic.slice(0, n).reduce((sum, num) => sum + num, 0);
}