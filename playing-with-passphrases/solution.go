package main

func PlayPass(s string, n int) string {
	// step 1, 2, 3: shift letters, replace digits, keep non-alphanumeric
	transformed := ""
	for _, ch := range s {
		if ch >= 'A' && ch <= 'Z' {
			shifted := ((ch - 'A' + rune(n)) % 26) + 'A'
			transformed += string(shifted)
		} else if ch >= '0' && ch <= '9' {
			digit := ch - '0'
			complement := 9 - digit
			transformed += string('0' + complement)
		} else {
			transformed += string(ch)
		}
	}

	// step 4: downcase letters in odd positions, upcase in even positions
	result := ""
	for i, ch := range transformed {
		if ch >= 'A' && ch <= 'Z' {
			if i%2 == 1 {
				result += string(ch + 32)
			} else {
				result += string(ch)
			}
		} else if ch >= 'a' && ch <= 'z' {
			if i%2 == 0 {
				result += string(ch - 32)
			} else {
				result += string(ch)
			}
		} else {
			result += string(ch)
		}
	}

	// step 5: reverse the result
	runes := []rune(result)
	for i, j := 0, len(runes)-1; i < j; i, j = i+1, j-1 {
		runes[i], runes[j] = runes[j], runes[i]
	}

	return string(runes)
}