package main

import "strconv"

func DigitsPower(n, p int) int {
	nStr := strconv.Itoa(n)

	var sum int64
	for i, digitChar := range nStr {
		digit := int64(digitChar - '0')
		power := int64(p + i)
		sum += powInt64(digit, power)
	}

	if sum%int64(n) == 0 {
		return int(sum / int64(n))
	}
	return -1
}

func powInt64(base, exp int64) int64 {
	result := int64(1)
	for i := int64(0); i < exp; i++ {
		result *= base
	}
	return result
}