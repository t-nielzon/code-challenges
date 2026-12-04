package main

import "strings"

// Kata: Moves in squared strings (IV)
// Difficulty: 6 kyu
//
// You are given a string of n lines, each substring being n characters long.
// We study transformations of this square of strings:
//
// - diag_2_sym: Symmetry with respect to the antidiagonal
// - rot_90_counter: Counterclockwise rotation 90 degrees
// - selfie_diag2_counterclock: Combines original, diag_2_sym, and rot_90_counter separated by |
// - oper: High-order function to apply a transformation function to the string

func diag_2_sym(s string) string {
	// Symmetry with respect to the antidiagonal
	return ""
}

func rot_90_counter(s string) string {
	// Counterclockwise rotation 90 degrees
	return ""
}

func selfie_diag2_counterclock(s string) string {
	// Combines original, diag_2_sym, and rot_90_counter with | separator
	return ""
}

func oper(fct func(string) string, s string) string {
	// Apply transformation function fct to string s
	return ""
}