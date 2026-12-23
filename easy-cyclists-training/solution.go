package main

import (
	"math"
)

func temps(v0, slope, dTot float64) int {
	const (
		GRAVITY_ACC = 9.81 * 3.6 * 60.0
		DRAG        = 60.0 * 0.3 / 3.6
		DELTA_T     = 1.0 / 60.0
		G_THRUST    = 60 * 3.6 * 3.6
		MASS        = 80.0
		WATTS0      = 225.0
		D_WATTS     = 0.5
	)

	t := 0.0
	v := v0
	d := 0.0
	watts := WATTS0

	for d < dTot {
		// Calculate slope function: sin(angle) where tan(angle) = slope/100
		slopeDecimal := slope / 100.0
		slopeFunc := slopeDecimal / math.Sqrt(1.0+slopeDecimal*slopeDecimal)

		// Calculate acceleration components
		gravityComponent := -GRAVITY_ACC * slopeFunc
		dragComponent := -DRAG * math.Abs(v) * math.Abs(v) / MASS

		var thrustComponent float64
		if watts > 0 && v > 0 {
			thrustComponent = G_THRUST * watts / (v * MASS)
		}

		gamma := gravityComponent + dragComponent + thrustComponent

		// If acceleration too small, set to zero
		if math.Abs(gamma) < 1e-5 {
			gamma = 0
		}

		// Check if John gives up
		if v-3.0 <= 1e-2 {
			return -1
		}

		// Update state
		v = v + gamma*DELTA_T
		d = d + v*DELTA_T/60.0
		watts = watts - D_WATTS*DELTA_T
		t = t + DELTA_T
	}

	return int(math.Round(t))
}