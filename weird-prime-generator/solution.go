package main

import "math"

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func isPrime(n int) bool {
	if n < 2 {
		return false
	}
	if n == 2 {
		return true
	}
	if n%2 == 0 {
		return false
	}
	for i := 3; i*i <= n; i += 2 {
		if n%i == 0 {
			return false
		}
	}
	return true
}

func an(n int) []int {
	if n <= 0 {
		return []int{}
	}
	result := make([]int, n)
	result[0] = 7
	for i := 2; i <= n; i++ {
		result[i-1] = result[i-2] + gcd(i, result[i-2])
	}
	return result
}

func gn(n int) []int {
	if n <= 0 {
		return []int{}
	}
	result := make([]int, n)
	result[0] = 1

	if n == 1 {
		return result
	}

	a := an(n)
	for i := 1; i < n; i++ {
		result[i] = a[i] - a[i-1]
	}
	return result
}

func countOnes(n int) int {
	g := gn(n)
	count := 0
	for _, v := range g {
		if v == 1 {
			count++
		}
	}
	return count
}

func pn(n int) []int {
	var result []int
	seen := make(map[int]bool)

	limit := 100

	for len(result) < n {
		g := gn(limit)
		for _, v := range g {
			if v != 1 && isPrime(v) && !seen[v] {
				result = append(result, v)
				seen[v] = true
				if len(result) == n {
					return result
				}
			}
		}
		limit = limit * 2
	}
	return result
}

func maxPn(n int) int {
	primes := pn(n)
	if len(primes) == 0 {
		return 0
	}
	max := primes[0]
	for _, p := range primes {
		if p > max {
			max = p
		}
	}
	return max
}

func anOver(n int) []float64 {
	a := an(n)
	g := gn(n)
	var result []float64

	for i := 0; i < len(g); i++ {
		if g[i] != 1 {
			result = append(result, float64(a[i])/float64(i+1))
		}
	}
	return result
}

func anOverAverage(n int) int {
	aOver := anOver(n)
	if len(aOver) == 0 {
		return 0
	}
	sum := 0.0
	for _, v := range aOver {
		sum += v
	}
	average := sum / float64(len(aOver))
	return int(math.Round(average))
}