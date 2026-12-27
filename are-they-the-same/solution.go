package main

func comp(a []int, b []int) bool {
	if a == nil || b == nil {
		return false
	}

	if len(a) != len(b) {
		return false
	}

	freq := make(map[int]int)
	for _, val := range a {
		squared := val * val
		freq[squared]++
	}

	for _, val := range b {
		count, exists := freq[val]
		if !exists || count == 0 {
			return false
		}
		freq[val]--
	}

	return true
}