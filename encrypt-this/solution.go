package main

import (
	"fmt"
	"strings"
)

func EncryptThis(text string) string {
	if text == "" {
		return ""
	}

	words := strings.Split(text, " ")
	encrypted := make([]string, len(words))

	for i, word := range words {
		if len(word) == 0 {
			encrypted[i] = ""
		} else if len(word) == 1 {
			encrypted[i] = fmt.Sprintf("%d", word[0])
		} else if len(word) == 2 {
			encrypted[i] = fmt.Sprintf("%d%c", word[0], word[1])
		} else {
			result := fmt.Sprintf("%d", word[0])
			result += string(word[len(word)-1])
			result += string(word[2 : len(word)-1])
			result += string(word[1])
			encrypted[i] = result
		}
	}

	return strings.Join(encrypted, " ")
}