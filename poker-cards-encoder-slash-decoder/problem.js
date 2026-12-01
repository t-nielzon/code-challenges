/*
 * Poker cards encoder/decoder
 * 
 * Consider a deck of 52 cards, represented by a string containing their suit and face value.
 * 
 * Write two functions: encode and decode
 * 
 * encode:
 *   input: array of strings (symbols)
 *   output: array of integers (codes) sorted in ascending order
 * 
 * decode:
 *   input: array of integers (codes)
 *   output: array of strings (symbols) sorted by code values
 * 
 * Example:
 *   encode(['Ac', 'Ks', '5h', 'Td', '3c']) -> [0, 2, 22, 30, 51]
 *   decode([0, 51, 30, 22, 2]) -> ['Ac', '3c', 'Td', '5h', 'Ks']
 * 
 * Card suits (by precedence):
 *   club: c (0), diamond: d (1), heart: h (2), spade: s (3)
 * 
 * Deck structure (13 cards per suit):
 *   c: 0-12 (A, 2-9, T, J, Q, K)
 *   d: 13-25
 *   h: 26-38
 *   s: 39-51
 */

function encode(cards) {
  // Your solution here
}

function decode(codes) {
  // Your solution here
}