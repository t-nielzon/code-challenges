package main

func LCM(numbers ...int) int {
	if len(numbers) == 0 {
		return 1
	}

	for _, n := range numbers {
		if n == 0 {
			return 0
		}
	}

	result := numbers[0]
	for i := 1; i < len(numbers); i++ {
		result = lcm(result, numbers[i])
	}
	return result
}

func gcd(a, b int) int {
	for b != 0 {
		a, b = b, a%b
	}
	return a
}

func lcm(a, b int) int {
	return (a * b) / gcd(a, b)
}