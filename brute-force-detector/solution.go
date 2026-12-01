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
		status := parts[1]
		
		if status == "LOGIN_FAIL" {
			failureCount[ip]++
			if failureCount[ip] >= 3 {
				suspicious[ip] = true
			}
		} else if status == "LOGIN_SUCCESS" {
			failureCount[ip] = 0
		}
	}
	
	var result []string
	for ip := range suspicious {
		result = append(result, ip)
	}
	
	sort.Strings(result)
	return result
}