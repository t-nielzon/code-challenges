package main

func createSpiral(n interface{}) [][]int {
	num, ok := n.(int)
	if !ok {
		return [][]int{}
	}

	if num < 1 {
		return [][]int{}
	}

	matrix := make([][]int, num)
	for i := range matrix {
		matrix[i] = make([]int, num)
	}

	top, bottom := 0, num-1
	left, right := 0, num-1
	counter := 1

	for top <= bottom && left <= right {
		// fill top row left to right
		for col := left; col <= right; col++ {
			matrix[top][col] = counter
			counter++
		}
		top++

		// fill right column top to bottom
		for row := top; row <= bottom; row++ {
			matrix[row][right] = counter
			counter++
		}
		right--

		// fill bottom row right to left
		if top <= bottom {
			for col := right; col >= left; col-- {
				matrix[bottom][col] = counter
				counter++
			}
			bottom--
		}

		// fill left column bottom to top
		if left <= right {
			for row := bottom; row >= top; row-- {
				matrix[row][left] = counter
				counter++
			}
			left++
		}
	}

	return matrix
}