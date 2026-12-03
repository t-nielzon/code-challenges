package main

import "unicode"

func Wave(s string) []string {
	if s == "" {
		return []string{}
	}
	
	var result []string
	runes := []rune(s)
	
	for i, char := range runes {
		if char != ' ' {
			temp := make([]rune, len(runes))
			copy(temp, runes)
			temp[i] = unicode.ToUpper(char)
			result = append(result, string(temp))
		}
	}
	
	return result
}