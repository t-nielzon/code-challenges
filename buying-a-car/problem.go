/*
Buying a car

Let us begin with an example:

A man has a rather old car being worth $2000. 
He saw a secondhand car being worth $8000. He wants to keep his old car until he can buy the secondhand one.

He thinks he can save $1000 each month but the prices of his old 
car and of the new one decrease of 1.5 percent per month.
Furthermore this percent of loss increases of 0.5 percent 
at the end of every two months.

Can you help him?

How many months will it take him to save up enough money to buy the car he wants, 
and how much money will he have left over?

Parameters:
- start_price_old: Old car price (positive int or float)
- start_price_new: New car price (positive int or float)
- saving_per_month: Amount saved per month (positive int or float)
- percent_loss_by_month: Depreciation percentage per month (positive float or int)

Returns:
- An array of two integers: [number of months, money left over]

Example:
nbMonths(2000, 8000, 1000, 1.5) should return [6, 766]

Edge cases:
nbMonths(12000, 8000, 1000, 1.5) should return [0, 4000]
nbMonths(8000, 8000, 1000, 1.5) should return [0, 0]
*/

package main

func NbMonths(startPriceOld, startPriceNew, savingPerMonth, percentLossByMonth float64) [2]int {
	// TODO: implement
}