package main

import (
	"strconv"
)

func Smallest(n int) [3]interface{} {
	s := strconv.Itoa(n)
	minNum := n
	minI := 0
	minJ := 0
	found := false
	
	for i := 0; i < len(s); i++ {
		for j := 0; j < len(s); j++ {
			// Remove digit at i
			intermediate := s[:i] + s[i+1:]
			
			// Insert at j in the intermediate string
			result := intermediate[:j] + string(s[i]) + intermediate[j:]
			
			// Convert to number
			newNum, _ := strconv.Atoi(result)
			
			// Update minimum (minimize number, then i, then j)
			if !found || newNum < minNum || (newNum == minNum && i < minI) || (newNum == minNum && i == minI && j < minJ) {
				minNum = newNum
				minI = i
				minJ = j
				found = true
			}
		}
	}
	
	return [3]interface{}{minNum, minI, minJ}
}