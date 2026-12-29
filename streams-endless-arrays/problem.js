/*
 * Streams - endless arrays
 * Difficulty: 5 kyu
 *
 * The goal of this kata is to write a Stream - an endless sequence of elements.
 * A Stream has two methods:
 *   - head(): returns the first element of the current Stream
 *   - tail(): returns a new Stream without the head
 *
 * A Stream is constructed with three parameters:
 *   - value: the start value
 *   - outputFn: the output function that controls what head() returns
 *   - stepFn: the stepping function that generates the next value
 *
 * Example:
 *   const naturalNumbers = new Stream(0, n => n, n => n + 1);
 *   naturalNumbers.head() // 0
 *   naturalNumbers.tail().head() // 1
 *   naturalNumbers.tail().tail().head() // 2
 */

class Stream {
  constructor(value, outputFn, stepFn) {
    // TODO
  }

  head() {
    // TODO
  }

  tail() {
    // TODO
  }
}