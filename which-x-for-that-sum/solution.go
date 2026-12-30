package kata

import "math"

func Solve(m float64) float64 {
	// the limit of U(n, x) as n approaches infinity is x/(1-x)^2
	// solving x/(1-x)^2 = m gives: mx^2 - (2m+1)x + m = 0
	// quadratic formula: x = [(2m+1) ± √(4m+1)] / (2m)
	// we want 0 < x < 1, so use the minus branch
	return ((2*m + 1) - math.Sqrt(4*m+1)) / (2 * m)
}