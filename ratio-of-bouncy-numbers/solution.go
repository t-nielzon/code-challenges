package main

import (
	"strconv"
	"errors"
)

func isBouncy(n int) bool {
	s := strconv.Itoa(n)
	if len(s) < 2 {
		return false
	}
	
	isIncreasing := true
	isDecreasing := true
	
	for i := 1; i < len(s); i++ {
		if s[i] < s[i-1] {
			isIncreasing = false
		}
		if s[i] > s[i-1] {
			isDecreasing = false
		}
	}
	
	return !isIncreasing && !isDecreasing
}

func bouncyRatio(ratio float64) (int, error) {
	if ratio < 0 || ratio > 99 {
		return 0, errors.New("ratio must be between 0% and 99%")
	}
	
	bouncyCount := 0
	targetRatio := ratio / 100.0
	
	for n := 1; ; n++ {
		if isBouncy(n) {
			bouncyCount++
		}
		
		currentRatio := float64(bouncyCount) / float64(n)
		if currentRatio >= targetRatio {
			return n, nil
		}
	}
}