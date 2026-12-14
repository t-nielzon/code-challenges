// problem.js
/*
Find Out the Number of Grains of Sand!

The wizard promises to give you a legendary magic item, but for that you must
guess the number of grains of magic sand that are in the wizard's bag.

The wizard gives you N tips in the form of congruences:
- If the number of grains were divided between m₁ people, a₁ grains would be left.
- If the number of grains were divided between m₂ people, a₂ grains would be left.
- ... and so on for N conditions.

Your task: Write the function number_of_grains that returns the minimum number
of grains that satisfies all conditions, or null if no solution exists.

The function receives information in the form of a list of tuples:
[(a1, m1), (a2, m2), ..., (aN, mN)]

Each tuple (a, m) represents: n ≡ a (mod m)

The mᵢ values can be very large (up to 10^20), so use BigInt to avoid
precision loss. Return the minimum non-negative integer satisfying all
conditions, or null if the wizard is trying to trick you.
*/

function number_of_grains(conditions) {
  // TODO: Implement solution
}