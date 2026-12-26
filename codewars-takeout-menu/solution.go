package main

import (
	"fmt"
	"strings"
)

func TakeOrder(hear <-chan string, speak chan<- string, done <-chan bool) {
	menu := GetMenu()
	total := 0.0

	for {
		select {
		case <-done:
			return
		case message := <-hear:
			if message == "place an order" {
				speak <- "ok"
			} else if strings.HasPrefix(message, "price ") {
				item := strings.TrimPrefix(message, "price ")
				if price, exists := menu[item]; exists {
					speak <- fmt.Sprintf("%.2f", price)
				} else {
					speak <- "unavailable"
				}
			} else if strings.HasPrefix(message, "order ") {
				item := strings.TrimPrefix(message, "order ")
				if price, exists := menu[item]; exists {
					total += float64(price)
					speak <- "ok"
				} else {
					speak <- "unavailable"
				}
			} else if message == "that is all" {
				speak <- fmt.Sprintf("%.2f", total)
			} else if message == "goodbye" {
				speak <- "goodbye"
			}
		}
	}
}