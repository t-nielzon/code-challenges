package main

func SumLudic(n int) int {
	ludic := []int{1}
	array := make([]int, 0, 150000)
	for i := 2; i <= 150000; i++ {
		array = append(array, i)
	}
	
	for len(ludic) < n {
		L := array[0]
		ludic = append(ludic, L)
		
		newArray := make([]int, 0)
		for i, val := range array[1:] {
			if i%L != L-1 {
				newArray = append(newArray, val)
			}
		}
		array = newArray
	}
	
	sum := 0
	for i := 0; i < n; i++ {
		sum += ludic[i]
	}
	return sum
}