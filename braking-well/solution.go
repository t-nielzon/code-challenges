package kata

import "math"

const (
	g = 9.81
	t = 1.0
	kmhToMs = 1 / 3.6
	msToKmh = 3.6
)

// dist calculates the total stopping distance in meters
// v: speed in km/h
// mu: coefficient of friction
// returns: total stopping distance in meters
func dist(v, mu float64) float64 {
	vMs := v * kmhToMs
	reactionDist := vMs * t
	brakingDist := (vMs * vMs) / (2 * mu * g)
	return reactionDist + brakingDist
}

// speed calculates the speed in km/h given the stopping distance
// d: stopping distance in meters
// mu: coefficient of friction
// returns: speed in km/h
func speed(d, mu float64) float64 {
	// d = v_ms * t + v_ms^2 / (2 * mu * g)
	// d = v_ms + v_ms^2 / (2 * mu * g)
	// Rearrange: v_ms^2 / (2*mu*g) + v_ms - d = 0
	// Multiply by (2*mu*g): v_ms^2 + 2*mu*g*v_ms - 2*mu*g*d = 0
	// Quadratic formula: v_ms = (-b ± sqrt(b^2 - 4ac)) / 2a
	// a = 1, b = 2*mu*g, c = -2*mu*g*d
	
	a := 1.0
	b := 2 * mu * g
	c := -2 * mu * g * d
	
	discriminant := b*b - 4*a*c
	vMs := (-b + math.Sqrt(discriminant)) / (2 * a)
	
	return vMs * msToKmh
}