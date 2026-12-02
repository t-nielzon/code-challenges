// solution.go
package main

func josephus(items []int, k int) []int {
	if len(items) == 0 {
		return []int{}
	}
	
	result := []int{}
	list := make([]int, len(items))
	copy(list, items)
	
	currentIndex := 0
	
	for len(list) > 0 {
		// count k positions from current, wrapping around
		currentIndex = (currentIndex + k - 1) % len(list)
		
		// add element at calculated index to result
		result = append(result, list[currentIndex])
		
		// remove element from list
		list = append(list[:currentIndex], list[currentIndex+1:]...)
		
		// wrap to 0 if index is now beyond list bounds
		if len(list) > 0 && currentIndex >= len(list) {
			currentIndex = 0
		}
	}
	
	return result
}