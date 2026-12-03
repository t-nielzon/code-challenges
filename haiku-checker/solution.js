function isHaiku(text) {
  if (!text) return false;
  
  let lines = text.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);
  
  if (lines.length !== 3) return false;
  
  let syllableCounts = lines.map(line => {
    let words = line.split(/\s+/).filter(w => w.length > 0);
    return words.reduce((sum, word) => sum + countSyllables(word), 0);
  });
  
  return syllableCounts[0] === 5 && 
         syllableCounts[1] === 7 && 
         syllableCounts[2] === 5;
}

function countSyllables(word) {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  
  if (word.length === 0) return 0;
  
  const vowels = 'aeiouy';
  let syllableCount = 0;
  let previousWasVowel = false;
  
  for (let char of word) {
    if (vowels.includes(char)) {
      if (!previousWasVowel) {
        syllableCount++;
      }
      previousWasVowel = true;
    } else {
      previousWasVowel = false;
    }
  }
  
  if (word.endsWith('e') && syllableCount > 1) {
    if (word.length > 1 && !vowels.includes(word[word.length - 2])) {
      syllableCount--;
    }
  }
  
  return Math.max(1, syllableCount);
}