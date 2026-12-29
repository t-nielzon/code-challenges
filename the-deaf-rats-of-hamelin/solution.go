package main

import "strings"

func DeafRats(s string) int {
	s = strings.ReplaceAll(s, " ", "")
	
	pIndex := strings.Index(s, "P")
	
	deafCount := 0
	
	for i := 0; i < pIndex; i += 2 {
		if s[i:i+2] == "O~" {
			deafCount++
		}
	}
	
	for i := pIndex + 1; i < len(s); i += 2 {
		if s[i:i+2] == "~O" {
			deafCount++
		}
	}
	
	return deafCount
}