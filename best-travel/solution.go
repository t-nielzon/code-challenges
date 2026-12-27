package main

func ChooseBestSum(t int, k int, ls []int) int {
	maxSum := -1
	
	var findCombinations func(index int, count int, currentSum int)
	findCombinations = func(index int, count int, currentSum int) {
		// prune if we've already exceeded the limit
		if currentSum > t {
			return
		}
		
		// base case: we've selected k towns
		if count == 0 {
			if currentSum > maxSum {
				maxSum = currentSum
			}
			return
		}
		
		// not enough towns left to select
		if index >= len(ls) {
			return
		}
		
		// try including the current town
		findCombinations(index+1, count-1, currentSum+ls[index])
		
		// try excluding the current town
		findCombinations(index+1, count, currentSum)
	}
	
	findCombinations(0, k, 0)
	
	return maxSum
}