package main

func Xbonacci(signature []int, n int) []int {
	if n == 0 {
		return []int{}
	}

	result := make([]int, 0, n)

	// add initial signature elements
	for i := 0; i < len(signature) && i < n; i++ {
		result = append(result, signature[i])
	}

	// generate remaining elements by summing the last len(signature) elements
	for len(result) < n {
		sum := 0
		start := len(result) - len(signature)
		for i := start; i < len(result); i++ {
			sum += result[i]
		}
		result = append(result, sum)
	}

	return result
}