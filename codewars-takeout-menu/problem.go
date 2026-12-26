package main

/*
CodeWars Takeout Menu (5 kyu)

You are taking customer orders via channels. The customer communicates through the hear channel,
and you respond via the speak channel.

Customer Dialogue:
- Opens with "place an order"
- May ask for "price {item}"
- Confirms order with "order {item}"
- May ask for items not on the menu
- Ends with "that is all"

Expected Responses:
- Respond with "ok" for "place an order" and "order {item}" (or "unavailable" if not on menu)
- Respond with price as string for "price {item}" (or "unavailable" if not on menu)
- Respond with total cost for "that is all"
- Respond with "goodbye" for "goodbye"

Stop when receiving on the done channel.

Note: GetMenu() is preloaded and returns map[string]float32 with menu items and prices.
*/

func TakeOrder(hear <-chan string, speak chan<- string, done <-chan bool) {
	// TODO: implement
}