package main

func MysteryRange(inputString string, n int) [2]int {
	var numbers []int
	seen := make(map[int]bool)
	
	if backtrack(inputString, 0, n, []int{}, seen, &numbers) {
		min, max := numbers[0], numbers[0]
		for _, num := range numbers {
			if num < min {
				min = num
			}
			if num > max {
				max = num
			}
		}
		return [2]int{min, max}
	}
	
	return [2]int{0, 0}
}

func backtrack(s string, idx int, remaining int, current []int, seen map[int]bool, result *[]int) bool {
	if remaining == 0 {
		if idx == len(s) {
			// validate consecutive range
			min, max := current[0], current[0]
			for _, num := range current {
				if num < min {
					min = num
				}
				if num > max {
					max = num
				}
			}
			if max-min+1 == len(current) {
				*result = current
				return true
			}
		}
		return false
	}
	
	if idx >= len(s) {
		return false
	}
	
	for endIdx := idx + 1; endIdx <= len(s); endIdx++ {
		numStr := s[idx:endIdx]
		
		// skip leading zeros
		if len(numStr) > 1 && numStr[0] == '0' {
			continue
		}
		
		num := 0
		for _, ch := range numStr {
			num = num*10 + int(ch-'0')
		}
		
		if !seen[num] {
			seen[num] = true
			newCurrent := append(current, num)
			if backtrack(s, endIdx, remaining-1, newCurrent, seen, result) {
				return true
			}
			delete(seen, num)
		}
	}
	
	return false
}