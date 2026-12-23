function hammingDistance(a, b) {
  return (a ^ b).toString(2).split('1').length - 1;
}