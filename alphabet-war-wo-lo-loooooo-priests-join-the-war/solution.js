function alphabetWar(fight) {
  const leftLetters = { w: 4, p: 3, b: 2, s: 1, t: 0 };
  const rightLetters = { m: 4, q: 3, d: 2, z: 1, j: 0 };
  
  const leftConvert = { m: 'w', q: 'p', d: 'b', z: 's' };
  const rightConvert = { w: 'm', p: 'q', b: 'd', s: 'z' };
  
  function hasBothTAndJ(arr, idx) {
    const hasT = (idx > 0 && arr[idx - 1] === 't') || (idx < arr.length - 1 && arr[idx + 1] === 't');
    const hasJ = (idx > 0 && arr[idx - 1] === 'j') || (idx < arr.length - 1 && arr[idx + 1] === 'j');
    return hasT && hasJ;
  }
  
  let letters = fight.split('');
  
  for (let i = 0; i < letters.length; i++) {
    if (letters[i] === 't') {
      if (i > 0 && rightLetters[letters[i - 1]] && letters[i - 1] !== 'j' && letters[i - 1] !== 't') {
        if (!hasBothTAndJ(letters, i - 1)) {
          letters[i - 1] = leftConvert[letters[i - 1]];
        }
      }
      if (i < letters.length - 1 && rightLetters[letters[i + 1]] && letters[i + 1] !== 'j' && letters[i + 1] !== 't') {
        if (!hasBothTAndJ(letters, i + 1)) {
          letters[i + 1] = leftConvert[letters[i + 1]];
        }
      }
    } else if (letters[i] === 'j') {
      if (i > 0 && leftLetters[letters[i - 1]] && letters[i - 1] !== 't' && letters[i - 1] !== 'j') {
        if (!hasBothTAndJ(letters, i - 1)) {
          letters[i - 1] = rightConvert[letters[i - 1]];
        }
      }
      if (i < letters.length - 1 && leftLetters[letters[i + 1]] && letters[i + 1] !== 't' && letters[i + 1] !== 'j') {
        if (!hasBothTAndJ(letters, i + 1)) {
          letters[i + 1] = rightConvert[letters[i + 1]];
        }
      }
    }
  }
  
  let leftScore = 0, rightScore = 0;
  for (let letter of letters) {
    leftScore += leftLetters[letter] || 0;
    rightScore += rightLetters[letter] || 0;
  }
  
  if (leftScore > rightScore) {
    return "Left side wins!";
  } else if (rightScore > leftScore) {
    return "Right side wins!";
  } else {
    return "Let's fight again!";
  }
}