package main

func SameFactRev(nMax int) []int {
	var result []int
	
	for n := 2; n < nMax; n++ {
		if isPalindrome(n) {
			continue
		}
		
		factorsN := getUniquePrimeFactors(n)
		rev := reverseNumber(n)
		factorsRev := getUniquePrimeFactors(rev)
		
		if mapsEqual(factorsN, factorsRev) {
			result = append(result, n)
		}
	}
	
	return result
}

func isPalindrome(n int) bool {
	return n == reverseNumber(n)
}

func reverseNumber(n int) int {
	rev := 0
	for n > 0 {
		rev = rev*10 + n%10
		n /= 10
	}
	return rev
}

func getUniquePrimeFactors(n int) map[int]bool {
	factors := make(map[int]bool)
	
	for n%2 == 0 {
		factors[2] = true
		n /= 2
	}
	
	for i := 3; i*i <= n; i += 2 {
		for n%i == 0 {
			factors[i] = true
			n /= i
		}
	}
	
	if n > 1 {
		factors[n] = true
	}
	
	return factors
}

func mapsEqual(m1, m2 map[int]bool) bool {
	if len(m1) != len(m2) {
		return false
	}
	for k := range m1 {
		if !m2[k] {
			return false
		}
	}
	return true
}