/*
 * A Rule of Divisibility by 13
 * 
 * When you divide successive powers of 10 by 13, you get the remainders: 1, 10, 9, 12, 3, 4 (repeating).
 * 
 * To apply the divisibility rule:
 * - Multiply each digit (from right to left) by the corresponding remainder (cycling through the sequence)
 * - Sum all products
 * - Repeat with the resulting sum until the value becomes stationary (doesn't change)
 * - Return the stationary value
 * 
 * Example: 1234567 → 178 → 87 → 87 (stationary)
 */

function divisibilityBy13(n) {
  // TODO: Implement the divisibility by 13 rule
}