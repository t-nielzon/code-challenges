/*
 * Wordle is a game where users try to guess a hidden 5 letter word.
 * Feedback is given for each guess, in the form of colored tiles,
 * indicating when letters match or occupy the correct position.
 *
 * Requirements:
 * - The function takes in two strings of 5 letters each: guess and solution
 * - Returns a string of 5 letters
 * - Each character corresponds to a guess letter:
 *   - 'b' (black): letter not present in answer
 *   - 'y' (yellow): letter present but in different location
 *   - 'g' (green): letter present in correct location
 * - A letter in correct position is always green
 * - Letters can only be green/yellow as many times as they appear in the answer
 * - Extra occurrences are marked 'b'
 * - Letters evaluated left to right
 */

function wordle(guess, answer) {
  
}