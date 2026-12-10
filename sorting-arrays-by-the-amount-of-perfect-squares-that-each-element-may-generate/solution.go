// solution.go
package main

import (
	"math"
	"sort"
	"strconv"
)

func SortByPerfsq(arr []int) []int {
	type numWithCount struct {
		num   int
		count int
	}
	
	nums := make([]numWithCount, len(arr))
	for i, num := range arr {
		count := countPerfectSquares(num)
		nums[i] = numWithCount{num, count}
	}
	
	sort.Slice(nums, func(i, j int) bool {
		if nums[i].count != nums[j].count {
			return nums[i].count > nums[j].count
		}
		return nums[i].num < nums[j].num
	})
	
	result := make([]int, len(nums))
	for i, nc := range nums {
		result[i] = nc.num
	}
	return result
}

func countPerfectSquares(num int) int {
	digits := strconv.Itoa(num)
	perms := generatePermutations(digits)
	
	perfectSquares := make(map[int]bool)
	for _, perm := range perms {
		if val, err := strconv.Atoi(perm); err == nil {
			if isPerfectSquare(val) {
				perfectSquares[val] = true
			}
		}
	}
	
	return len(perfectSquares)
}

func generatePermutations(s string) []string {
	seen := make(map[string]bool)
	var result []string
	var backtrack func([]rune, int)
	backtrack = func(chars []rune, start int) {
		if start == len(chars) {
			perm := string(chars)
			if !seen[perm] {
				seen[perm] = true
				result = append(result, perm)
			}
			return
		}
		for i := start; i < len(chars); i++ {
			chars[start], chars[i] = chars[i], chars[start]
			backtrack(chars, start+1)
			chars[start], chars[i] = chars[i], chars[start]
		}
	}
	backtrack([]rune(s), 0)
	return result
}

func isPerfectSquare(num int) bool {
	if num < 0 {
		return false
	}
	root := int(math.Sqrt(float64(num)))
	return root*root == num
}