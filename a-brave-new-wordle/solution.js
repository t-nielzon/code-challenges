function wordle(guess, answer) {
  const result = Array(5).fill('');
  
  // First pass: mark greens and collect remaining letter counts from answer
  const remaining = {};
  for (let i = 0; i < 5; i++) {
    if (guess[i] === answer[i]) {
      result[i] = 'g';
    } else {
      remaining[answer[i]] = (remaining[answer[i]] || 0) + 1;
    }
  }
  
  // Second pass: mark yellows and blacks for non-green positions
  for (let i = 0; i < 5; i++) {
    if (result[i] === '') {
      if (remaining[guess[i]] && remaining[guess[i]] > 0) {
        result[i] = 'y';
        remaining[guess[i]]--;
      } else {
        result[i] = 'b';
      }
    }
  }
  
  return result.join('');
}