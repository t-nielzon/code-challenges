function toLeet(str) {
  const map = {
    'a': 'α',
    'b': 'β',
    'd': 'δ',
    'e': 'ε',
    'i': 'ι',
    'k': 'κ',
    'n': 'η',
    'o': 'θ',
    'p': 'ρ',
    'r': 'π',
    't': 'τ',
    'u': 'μ',
    'v': 'υ',
    'w': 'ω',
    'x': 'χ',
    'y': 'γ'
  };
  
  return str.split('').map(char => {
    const lower = char.toLowerCase();
    return map[lower] || lower;
  }).join('');
}