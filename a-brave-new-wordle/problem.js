// Wordle is a game where users try to guess a hidden 5 letter word.
// Feedback is given for each guess, in the form of colored tiles,
// indicating when letters match or occupy the correct position.
//
// Make a function that takes in a 5 letter guess and, comparing to
// a known solution, returns clues for the user to solve the wordle puzzle.
//
// Requirements:
// - The function takes in two strings of 5 letters each: a guess and a solution
// - The function returns a string of 5 letters
// - Returned string composition:
//   - 'b' (black) when the letter is not present in the answer
//   - 'y' (yellow) when the letter is present but in a different location
//   - 'g' (green) when the letter is present and in the right location
//
// Duplicates:
// - A letter in the correct place is always green
// - A letter can only be green or yellow as many times as it appears
//   in the solution. Extra occurrences are marked as 'b'
// - Letters are evaluated left to right

function wordle(guess, solution) {
}