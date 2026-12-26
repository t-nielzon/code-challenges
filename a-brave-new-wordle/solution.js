function wordle(guess, solution) {
  const result = Array(5).fill('');
  const solutionLetters = solution.split('');
  
  // First pass: mark greens and remove matched letters from solution
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'g';
      solutionLetters[i] = null;
    }
  }
  
  // Second pass: mark yellows and blacks
  for (let i = 0; i < 5; i++) {
    if (result[i] === '') {
      const letterIndex = solutionLetters.indexOf(guess[i]);
      if (letterIndex !== -1) {
        result[i] = 'y';
        solutionLetters[letterIndex] = null;
      } else {
        result[i] = 'b';
      }
    }
  }
  
  return result.join('');
}