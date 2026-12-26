package main

import "strings"

func LongestConsec(strarr []string, k int) string {
	n := len(strarr)

	if n == 0 || k > n || k <= 0 {
		return ""
	}

	var longest string

	for i := 0; i <= n-k; i++ {
		consecutive := strings.Join(strarr[i:i+k], "")
		if len(consecutive) > len(longest) {
			longest = consecutive
		}
	}

	return longest
}