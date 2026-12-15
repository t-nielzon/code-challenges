/*
Buying a car

A man has a rather old car being worth a certain amount.
He saw a secondhand car being worth more. He wants to keep his old car until he can buy the secondhand one.

He thinks he can save a certain amount each month but the prices of his old 
car and of the new one decrease by a certain percent per month.
Furthermore this percent of loss increases by 0.5 percent at the end of every two months.

Can you help him figure out how many months it will take to save up enough money to buy the car he wants,
and how much money will he have left over?

Parameters:
- start_price_old (positive int or float): Old car price
- start_price_new (positive int or float): New car price
- saving_per_month (positive int or float): Amount saved each month
- percent_loss_by_month (positive float or int): Depreciation rate per month

Returns: [months, leftover_money]
- months: number of months until he can afford the new car
- leftover_money: rounded integer of money left after buying

Note: Selling, buying and saving are done at end of month.
If the old car is already worth more than or equal to the new car, return [0, difference].
*/

package main

func nbMonths(startPriceOld int, startPriceNew int, savingPerMonth int, percentLossByMonth float64) [2]int {
	// TODO: implement
	return [2]int{0, 0}
}