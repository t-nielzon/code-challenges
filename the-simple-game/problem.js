/*
The Simple Game - Kata 5 kyu

Play a game with a string of digits 0-9. Reduce the string to zero length by removing digits from the left.
Rules:
- If leftmost digit is n, you can remove up to n digits from the left (inclusive)
- After removal, the new leftmost digit is reduced by the number of digits removed
- If the reduction causes the leftmost digit to fall to 0 or below, the move is invalid
- The final move must reduce the string to exactly zero length (exact count)

Examples:
- "4621" → [(4,)] — Remove all 4 digits (leftmost is 4)
- "6348" → [(2, 2)] — Remove 2 to get "28", then remove 2 to get ""
- "12345" → [] — No winning sequence possible

Find the shortest sequence(s) of moves to win. Return all tied sequences sorted ascending.
If the game is unwinnable, return an empty array.
*/

function solve(s) {
  
}