package main

func MaxSequence(arr []int) int {
	maxCurrent := 0
	maxGlobal := 0
	
	for _, num := range arr {
		maxCurrent = maxCurrent + num
		if maxCurrent < 0 {
			maxCurrent = 0
		}
		if maxCurrent > maxGlobal {
			maxGlobal = maxCurrent
		}
	}
	
	return maxGlobal
}