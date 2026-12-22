/*
Wordle Game Solver

Make a function that takes in a 5 letter guess and, comparing to a known solution,
returns clues for the user to solve the wordle puzzle.

Requirements:
- The function takes in two strings of 5 letters each, a guess and a solution.
- The function returns a string of 5 letters.
- The returned string is composed of letters each corresponding to a letter of the guess:
  'b' (black) when the letter is not present in the answer
  'y' (yellow) when the letter is present but in a different location
  'g' (green) when the letter is present and in the right location

Duplicates:
- A letter appearing in the correct place is always green, including if it appears elsewhere.
- A letter can only be green or yellow as many times as it appears in the correct answer.
- Extra occurrences of that letter are marked as 'b'.
- Letters are evaluated left to right.
*/

function wordle(guess, answer) {
  
}