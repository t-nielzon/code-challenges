function scramble(str1, str2) {
  const freq = {};
  
  for (const char of str1) {
    freq[char] = (freq[char] || 0) + 1;
  }
  
  for (const char of str2) {
    if (!freq[char] || freq[char] === 0) {
      return false;
    }
    freq[char]--;
  }
  
  return true;
}