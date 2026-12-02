function toLeet(str) {
  const scroll = {
    a: ['4', '@'],
    b: ['|3', '8'],
    d: ['|)', 'o|'],
    e: ['3'],
    f: ['|='],
    g: ['9', '6'],
    h: ['|-|', ']-[', '}-{', '(-)', ')-(', '#'],
    i: ['1', '!', ']['],
    j: ['_|'],
    k: ['|<', '|{'],
    l: ['|_'],
    n: ['|\\|'],
    o: ['0'],
    p: ['|2', '|D'],
    q: ['(,)'],
    r: ['|Z', '|?'],
    s: ['5', '$'],
    t: ['+', '7'],
    v: ['|/', '\\/'],
    w: ['\\^/', '//'],
    x: ['><', '}{'],
    y: ['`/'],
    z: ['(\\)']
  };
  
  let result = '';
  let lastChar = null;
  let lastKeyIndex = -1;
  
  for (const char of str) {
    if (char === ' ') {
      result += ' ';
    } else if (scroll[char]) {
      const keys = scroll[char];
      let keyIndex = 0;
      
      if (char === lastChar && keys.length > 1) {
        keyIndex = (lastKeyIndex + 1) % keys.length;
      }
      
      result += keys[keyIndex];
      lastChar = char;
      lastKeyIndex = keyIndex;
    } else {
      result += char;
    }
  }
  
  return result;
}