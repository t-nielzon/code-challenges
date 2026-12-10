package main

import "math"

func NbMonths(startPriceOld, startPriceNew, savingPerMonth, percentLossByMonth float64) [2]int {
	if startPriceOld >= startPriceNew {
		return [2]int{0, int(math.Round(startPriceOld - startPriceNew))}
	}
	
	oldCar := startPriceOld
	newCar := startPriceNew
	savings := 0.0
	percentLoss := percentLossByMonth
	
	for month := 1; month <= 1000; month++ {
		if month%2 == 0 {
			percentLoss += 0.5
		}
		
		oldCar *= (1 - percentLoss/100)
		newCar *= (1 - percentLoss/100)
		
		savings += savingPerMonth
		
		if oldCar+savings >= newCar {
			return [2]int{month, int(math.Round(oldCar + savings - newCar))}
		}
	}
	
	return [2]int{-1, -1}
}