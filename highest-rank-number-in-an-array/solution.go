package main

func HighestRankNumber(arr []int) int {
	freqMap := make(map[int]int)
	for _, num := range arr {
		freqMap[num]++
	}
	
	maxFreq := 0
	for _, freq := range freqMap {
		if freq > maxFreq {
			maxFreq = freq
		}
	}
	
	result := 0
	for num, freq := range freqMap {
		if freq == maxFreq && num > result {
			result = num
		}
	}
	
	return result
}