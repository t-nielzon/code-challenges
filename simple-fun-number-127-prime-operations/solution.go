package main

func primeFactorization(n int64) map[int64]int {
	factors := make(map[int64]int)
	
	for n%2 == 0 {
		factors[2]++
		n /= 2
	}
	
	for i := int64(3); i*i <= n; i += 2 {
		for n%i == 0 {
			factors[i]++
			n /= i
		}
	}
	
	if n > 1 {
		factors[n]++
	}
	
	return factors
}

func PrimeOperations(x, y int64) int {
	factX := primeFactorization(x)
	factY := primeFactorization(y)
	
	allPrimes := make(map[int64]bool)
	for p := range factX {
		allPrimes[p] = true
	}
	for p := range factY {
		allPrimes[p] = true
	}
	
	operations := 0
	for p := range allPrimes {
		expX := factX[p]
		expY := factY[p]
		diff := expX - expY
		if diff < 0 {
			diff = -diff
		}
		operations += diff
	}
	
	return operations
}