/*
 * Chess Bitboard
 * 
 * Implement a `Bitboard` class that represents a chessboard as an unsigned 64-bit value stored in `bitboard`. 
 * Each bit represents one square.
 * 
 * Square Mapping (little-endian rank-file mapping):
 * - Bit 0 = a1, Bit 1 = b1, ..., Bit 7 = h1
 * - Bit 8 = a2, Bit 9 = b2, ..., Bit 15 = h2
 * - ...
 * - Bit 56 = a8, Bit 57 = b8, ..., Bit 63 = h8
 * 
 * Methods to implement:
 * - test(sq): Returns true if bit at index sq (0-63) is set, false otherwise
 * - set(sq): Sets the bit at index sq to 1
 * - clear(sq): Clears the bit at index sq to 0
 * - pop(): Finds the least significant set bit, clears it, returns its index (0-63)
 * - count(): Returns the number of set bits (population count)
 * - toString(): Returns human-readable string representation of the board as 8 ranks
 */

class Bitboard {
  constructor(value = 0n) {
    this.bitboard = value;
  }

  test(sq) {
  }

  set(sq) {
  }

  clear(sq) {
  }

  pop() {
  }

  count() {
  }

  toString() {
  }
}