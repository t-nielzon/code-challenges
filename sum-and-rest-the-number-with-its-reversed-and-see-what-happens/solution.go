var memo []int

func SumAndRest(n int) int {
	if memo == nil {
		memo = make([]int, 0)
	}

	num := 0
	if len(memo) > 0 {
		num = memo[len(memo)-1]
	}

	for len(memo) < n {
		num++
		if num%10 == 0 {
			continue
		}

		reversed := reverseNumber(num)
		sum := num + reversed
		diff := abs(num - reversed)

		if diff != 0 && sum%diff == 0 {
			memo = append(memo, num)
		}
	}

	return memo[n-1]
}

func reverseNumber(num int) int {
	reversed := 0
	for num > 0 {
		reversed = reversed*10 + num%10
		num /= 10
	}
	return reversed
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}