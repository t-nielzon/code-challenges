// solution.go
package main

import (
	"math"
)

func solve(a, b, c, alpha, beta, gamma int) []int {
	// Convert degrees to radians
	toRad := func(deg int) float64 {
		return float64(deg) * math.Pi / 180.0
	}
	
	alphaRad := toRad(alpha)
	betaRad := toRad(beta)
	gammaRad := toRad(gamma)
	
	// Calculate position of C relative to O
	// Point A: distance a from O at angle alpha
	ax := float64(a) * math.Cos(alphaRad)
	ay := float64(a) * math.Sin(alphaRad)
	
	// Point B: distance b from A at angle (alpha + beta)
	bx := ax + float64(b)*math.Cos(alphaRad+betaRad)
	by := ay + float64(b)*math.Sin(alphaRad+betaRad)
	
	// Point C: distance c from B at angle (alpha + beta + gamma)
	cx := bx + float64(c)*math.Cos(alphaRad+betaRad+gammaRad)
	cy := by + float64(c)*math.Sin(alphaRad+betaRad+gammaRad)
	
	// Distance CO
	distance := math.Sqrt(cx*cx + cy*cy)
	distanceInt := int(math.Round(distance))
	
	// Angle tOC in degrees
	angleRad := math.Atan2(cy, cx)
	angleDeg := angleRad * 180.0 / math.Pi
	
	// Normalize angle to [0, 360)
	if angleDeg < 0 {
		angleDeg += 360.0
	}
	
	// Extract degrees, minutes, seconds
	degrees := int(angleDeg)
	remaining := (angleDeg - float64(degrees)) * 60.0
	minutes := int(remaining)
	seconds := int((remaining - float64(minutes)) * 60.0)
	
	return []int{distanceInt, degrees, minutes, seconds}
}