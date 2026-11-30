package main

func TwoSum(numbers []int, target int) [2]int {
	seen := make(map[int]int)
	for i, num := range numbers {
		complement := target - num
		if idx, exists := seen[complement]; exists {
			if idx < i {
				return [2]int{idx, i}
			}
			return [2]int{i, idx}
		}
		seen[num] = i
	}
	return [2]int{}
}