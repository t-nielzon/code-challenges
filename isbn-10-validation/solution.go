package main

func IsValidISBN(isbn string) bool {
	if len(isbn) != 10 {
		return false
	}

	sum := 0

	for i := 0; i < 9; i++ {
		if isbn[i] < '0' || isbn[i] > '9' {
			return false
		}
		digit := int(isbn[i] - '0')
		sum += digit * (i + 1)
	}

	lastChar := isbn[9]
	if lastChar == 'X' {
		sum += 10 * 10
	} else if lastChar >= '0' && lastChar <= '9' {
		digit := int(lastChar - '0')
		sum += digit * 10
	} else {
		return false
	}

	return sum%11 == 0
}