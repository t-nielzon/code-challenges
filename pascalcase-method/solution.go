package solution

import "strings"

/*
Write a method that converts a string to PascalCase.
All words must have their first letter capitalized and spaces must be removed.

Examples (input --> output):
"hello case" --> "HelloCase"
"pascal case word" --> "PascalCaseWord"
*/

func CamelCase(str string) string {
	words := strings.Split(str, " ")
	result := ""
	
	for _, word := range words {
		if len(word) > 0 {
			result += strings.ToUpper(word[:1]) + word[1:]
		}
	}
	
	return result
}