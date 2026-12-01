package main

func NthNumber(n int) int {
	count := 0
	num := 10

	for {
		digitSum := 0
		temp := num
		for temp > 0 {
			digitSum += temp % 10
			temp /= 10
		}

		if digitSum > 1 {
			power := 1
			for {
				power *= digitSum
				if power == num {
					count++
					if count == n {
						return num
					}
					break
				}
				if power > num {
					break
				}
			}
		}

		num++
	}
}