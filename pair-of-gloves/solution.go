package main

func NumberOfPairs(gloves []string) int {
	colorCount := make(map[string]int)
	
	for _, glove := range gloves {
		colorCount[glove]++
	}
	
	pairs := 0
	for _, count := range colorCount {
		pairs += count / 2
	}
	
	return pairs
}