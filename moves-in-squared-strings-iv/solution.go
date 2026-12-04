package main

import "strings"

func parseGrid(s string) [][]string {
	lines := strings.Split(s, "\n")
	grid := make([][]string, len(lines))
	for i, line := range lines {
		grid[i] = strings.Split(line, "")
	}
	return grid
}

func gridToString(grid [][]string) string {
	var result strings.Builder
	for i, row := range grid {
		if i > 0 {
			result.WriteString("\n")
		}
		result.WriteString(strings.Join(row, ""))
	}
	return result.String()
}

func diag_2_sym(s string) string {
	grid := parseGrid(s)
	n := len(grid)
	result := make([][]string, n)
	for i := range result {
		result[i] = make([]string, n)
	}
	
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			result[i][j] = grid[n-1-j][n-1-i]
		}
	}
	
	return gridToString(result)
}

func rot_90_counter(s string) string {
	grid := parseGrid(s)
	n := len(grid)
	result := make([][]string, n)
	for i := range result {
		result[i] = make([]string, n)
	}
	
	for i := 0; i < n; i++ {
		for j := 0; j < n; j++ {
			result[i][j] = grid[j][n-1-i]
		}
	}
	
	return gridToString(result)
}

func selfie_diag2_counterclock(s string) string {
	diag2 := diag_2_sym(s)
	rot90 := rot_90_counter(s)
	
	origLines := strings.Split(s, "\n")
	diag2Lines := strings.Split(diag2, "\n")
	rot90Lines := strings.Split(rot90, "\n")
	
	var result strings.Builder
	for i := 0; i < len(origLines); i++ {
		if i > 0 {
			result.WriteString("\n")
		}
		result.WriteString(origLines[i])
		result.WriteString("|")
		result.WriteString(diag2Lines[i])
		result.WriteString("|")
		result.WriteString(rot90Lines[i])
	}
	
	return result.String()
}

func oper(fct func(string) string, s string) string {
	return fct(s)
}