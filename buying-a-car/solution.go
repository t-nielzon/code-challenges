package main

import "math"

func nbMonths(startPriceOld int, startPriceNew int, savingPerMonth int, percentLossByMonth float64) [2]int {
	if startPriceOld >= startPriceNew {
		return [2]int{0, startPriceOld - startPriceNew}
	}

	months := 0
	savings := 0
	oldCarPrice := float64(startPriceOld)
	newCarPrice := float64(startPriceNew)
	currentPercent := percentLossByMonth

	for {
		months++
		savings += savingPerMonth

		// increase depreciation rate every 2 months
		if months%2 == 0 {
			currentPercent += 0.5
		}

		// apply depreciation to both cars
		oldCarPrice *= (1 - currentPercent/100)
		newCarPrice *= (1 - currentPercent/100)

		// check if he can afford the new car
		available := oldCarPrice + float64(savings) - newCarPrice
		if available >= 0 {
			return [2]int{months, int(math.Round(available))}
		}
	}
}