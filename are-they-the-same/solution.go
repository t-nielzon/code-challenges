package main

import "sort"

func Comp(a []int, b []int) bool {
	if a == nil || b == nil {
		return false
	}
	
	if len(a) != len(b) {
		return false
	}
	
	squared := make([]int, len(a))
	for i, v := range a {
		squared[i] = v * v
	}
	
	sort.Ints(squared)
	sort.Ints(b)
	
	for i := 0; i < len(squared); i++ {
		if squared[i] != b[i] {
			return false
		}
	}
	
	return true
}