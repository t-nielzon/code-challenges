// solution.go

package main

func IsValidISBN(isbn string) bool {
	if len(isbn) != 10 {
		return false
	}

	// first 9 characters must be digits
	for i := 0; i < 9; i++ {
		if isbn[i] < '0' || isbn[i] > '9' {
			return false
		}
	}

	// last character must be digit or X
	lastChar := isbn[9]
	if (lastChar < '0' || lastChar > '9') && lastChar != 'X' {
		return false
	}

	// calculate sum of digit * position
	sum := 0
	for i := 0; i < 10; i++ {
		var digit int
		if i < 9 {
			digit = int(isbn[i] - '0')
		} else {
			if isbn[i] == 'X' {
				digit = 10
			} else {
				digit = int(isbn[i] - '0')
			}
		}
		sum += digit * (i + 1)
	}

	return sum%11 == 0
}