// solution.go

func ConsecKprimes(k int, arr []int) int {
	if len(arr) < 2 {
		return 0
	}
	
	count := 0
	for i := 0; i < len(arr)-1; i++ {
		if countPrimeFactors(arr[i]) == k && countPrimeFactors(arr[i+1]) == k {
			count++
		}
	}
	return count
}

func countPrimeFactors(n int) int {
	count := 0
	
	// count factor 2
	for n%2 == 0 {
		count++
		n = n / 2
	}
	
	// count odd factors from 3 onwards
	for i := 3; i*i <= n; i += 2 {
		for n%i == 0 {
			count++
			n = n / i
		}
	}
	
	// if n is still greater than 1, it's a prime factor
	if n > 1 {
		count++
	}
	
	return count
}