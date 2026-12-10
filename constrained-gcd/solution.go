package kata

import "sort"

func Solve(n, k int) []int {
	// Find all divisors of n
	var divisors []int
	for i := 1; i*i <= n; i++ {
		if n%i == 0 {
			divisors = append(divisors, i)
			if i != n/i {
				divisors = append(divisors, n/i)
			}
		}
	}

	// Sort divisors in descending order to maximize GCD
	sort.Sort(sort.Reverse(sort.IntSlice(divisors)))

	// Minimum sum of k distinct positive integers: 1+2+...+k = k(k+1)/2
	minSum := k * (k + 1) / 2

	// Try each divisor from largest to smallest
	for _, g := range divisors {
		quotient := n / g
		if quotient >= minSum {
			// Can construct k distinct numbers summing to n with GCD = g
			result := make([]int, k)

			// Start with [1, 2, 3, ..., k] and scale by g
			for i := 0; i < k; i++ {
				result[i] = (i + 1) * g
			}

			// Add remaining sum to the last element to reach target
			remaining := quotient - minSum
			result[k-1] += remaining * g

			return result
		}
	}

	return []int{}
}