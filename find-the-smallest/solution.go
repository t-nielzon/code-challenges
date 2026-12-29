package kata

import (
	"strconv"
)

func Smallest(n int) [3]int {
	s := strconv.Itoa(n)
	
	minNum := n
	minI := 0
	minJ := 0
	
	for i := 0; i < len(s); i++ {
		for j := 0; j < len(s); j++ {
			remaining := s[:i] + s[i+1:]
			digit := string(s[i])
			
			newStr := remaining[:j] + digit + remaining[j:]
			num, _ := strconv.Atoi(newStr)
			
			if num < minNum || (num == minNum && (i < minI || (i == minI && j < minJ))) {
				minNum = num
				minI = i
				minJ = j
			}
		}
	}
	
	return [3]int{minNum, minI, minJ}
}