package main

import "strings"

func SpinWords(str string) string {
	words := strings.Fields(str)
	
	for i, word := range words {
		if len(word) >= 5 {
			runes := []rune(word)
			for j, k := 0, len(runes)-1; j < k; j, k = j+1, k-1 {
				runes[j], runes[k] = runes[k], runes[j]
			}
			words[i] = string(runes)
		}
	}
	
	return strings.Join(words, " ")
}