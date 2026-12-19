package main

import (
	"strconv"
)

func smallest(n int) [3]int {
	s := strconv.Itoa(n)
	
	minNum := -1
	var minI, minJ int
	found := false
	
	for i := 0; i < len(s); i++ {
		temp := s[:i] + s[i+1:]
		
		for j := 0; j <= len(temp); j++ {
			newS := temp[:j] + string(s[i]) + temp[j:]
			resultNum, _ := strconv.Atoi(newS)
			
			if !found || resultNum < minNum {
				minNum = resultNum
				minI = i
				minJ = j
				found = true
			}
		}
	}
	
	return [3]int{minNum, minI, minJ}
}