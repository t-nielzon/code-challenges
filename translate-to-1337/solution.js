function to_leet(str) {
  const scroll = {
    'a': ['4', '@'],
    'b': ['|3', '8'],
    'd': ['|)', 'o|'],
    'e': ['3'],
    'f': ['|='],
    'g': ['9', '6'],
    'h': ['|-|', ']-[', '}-{', '(-)', ')-(', '#'],
    'i': ['1', '!', ']['],
    'j': ['_|'],
    'k': ['|<', '|{'],
    'l': ['|_'],
    'n': ['|\\|'],
    'o': ['0'],
    'p': ['|2', '|D'],
    'q': ['(,)'],
    'r': ['|Z', '|?'],
    's': ['5', '$'],
    't': ['+', '7'],
    'v': ['|/', '\\/'],
    'w': ['\\^/', '//'],
    'x': ['><', '}{'],
    'y': ['`/'],
    'z': ['(\\)']
  };

  const keyIndex = {};
  let result = '';

  for (let char of str) {
    if (char === ' ') {
      result += ' ';
    } else if (scroll[char]) {
      const keys = scroll[char];
      if (keyIndex[char] === undefined) {
        keyIndex[char] = 0;
      }
      result += keys[keyIndex[char]];
      keyIndex[char] = (keyIndex[char] + 1) % keys.length;
    } else {
      result += char;
    }
  }

  return result;
}