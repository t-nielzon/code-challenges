package main

func bouncingBall(h float64, bounce float64, window float64) int {
	if h <= 0 || bounce <= 0 || bounce >= 1 || window >= h {
		return -1
	}
	
	count := 1 // initial drop
	currentHeight := h * bounce
	
	for currentHeight > window {
		count += 2 // one pass going up, one coming down
		currentHeight *= bounce
	}
	
	return count
}