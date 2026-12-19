// solution.go
package main

import (
	"sort"
	"strings"
)

func DetectBruteForce(logs []string) []string {
	failureCount := make(map[string]int)
	suspicious := make(map[string]bool)

	for _, log := range logs {
		parts := strings.Fields(log)
		if len(parts) < 2 {
			continue
		}

		ip := parts[0]
		event := parts[1]

		if event == "LOGIN_FAIL" {
			failureCount[ip]++
			if failureCount[ip] >= 3 {
				suspicious[ip] = true
			}
		} else if event == "LOGIN_SUCCESS" {
			failureCount[ip] = 0
		}
	}

	result := make([]string, 0)
	for ip := range suspicious {
		result = append(result, ip)
	}
	sort.Strings(result)
	return result
}