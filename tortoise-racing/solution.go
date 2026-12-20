package main

func race(v1, v2, g int) [3]int {
	if v1 >= v2 {
		return [3]int{-1, -1, -1}
	}

	timeInSeconds := (g * 3600) / (v2 - v1)

	hours := timeInSeconds / 3600
	remaining := timeInSeconds % 3600
	minutes := remaining / 60
	seconds := remaining % 60

	return [3]int{hours, minutes, seconds}
}