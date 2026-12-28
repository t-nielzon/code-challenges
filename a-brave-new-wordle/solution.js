function wordle(guess, answer) {
  const result = Array(5).fill('b');
  const answerLetters = answer.split('');
  
  // first pass: mark greens and track remaining letters
  for (let i = 0; i < 5; i++) {
    if (guess[i] === answer[i]) {
      result[i] = 'g';
      answerLetters[i] = null;
    }
  }
  
  // second pass: mark yellows for non-greens
  for (let i = 0; i < 5; i++) {
    if (result[i] === 'b') {
      const letterIndex = answerLetters.indexOf(guess[i]);
      if (letterIndex !== -1) {
        result[i] = 'y';
        answerLetters[letterIndex] = null;
      }
    }
  }
  
  return result.join('');
}