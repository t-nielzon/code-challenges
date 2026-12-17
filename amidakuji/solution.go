package kata

func Amidakuji(ladder []string) []int {
	if len(ladder) == 0 {
		return []int{}
	}
	
	n := len(ladder[0])
	positions := make([]int, n)
	for i := 0; i < n; i++ {
		positions[i] = i
	}
	
	for _, row := range ladder {
		for i := 0; i < n-1; i++ {
			if row[i] == '1' {
				positions[i], positions[i+1] = positions[i+1], positions[i]
			}
		}
	}
	
	result := make([]int, n)
	for i := 0; i < n; i++ {
		result[positions[i]] = i
	}
	
	return result
}