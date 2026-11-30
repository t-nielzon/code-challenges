package main

import "math"

func c(k int64) int {
	// Find m such that m^2 = k
	// If k is not a perfect square, there are no solutions
	m := int64(math.Sqrt(float64(k)) + 0.5)
	
	if m*m != k {
		// Try m-1 or m+1 in case of floating point rounding error
		if m > 0 && (m-1)*(m-1) == k {
			m = m - 1
		} else if (m+1)*(m+1) == k {
			m = m + 1
		} else {
			return 0
		}
	}
	
	// We need to find solutions to x*y = m^3
	// The number of solutions equals the number of divisors of m^3
	// If m = p1^b1 * p2^b2 * ... * pn^bn
	// Then m^3 = p1^(3*b1) * p2^(3*b2) * ... * pn^(3*bn)
	// Number of divisors = (3*b1 + 1) * (3*b2 + 1) * ... * (3*bn + 1)
	
	result := 1
	temp := m
	
	// Factorize m and calculate divisor count
	for d := int64(2); d*d <= temp; d++ {
		if temp%d == 0 {
			count := 0
			for temp%d == 0 {
				temp /= d
				count++
			}
			// For m^3, multiply exponent by 3
			result *= (3*count + 1)
		}
	}
	
	// If temp > 1, it's a remaining prime factor with exponent 1 in m
	if temp > 1 {
		result *= 4 // 3*1 + 1
	}
	
	return result
}