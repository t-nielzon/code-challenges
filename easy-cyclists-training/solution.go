package main

import "math"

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

	v := v0
	watts := WATTS0
	distance := 0.0
	t := 0.0

	slopeRad := slope / 100.0

	for distance < dTot {
		// calculate acceleration components
		gravityAcc := -GRAVITY_ACC * slopeRad
		dragAcc := -DRAG * v * v / MASS

		var thrustAcc float64
		if watts > 0 && v > 0 {
			thrustAcc = G_THRUST * watts / (v * MASS)
		}

		gamma := gravityAcc + dragAcc + thrustAcc

		if math.Abs(gamma) < 1e-5 {
			gamma = 0
		}

		// update speed
		v = v + gamma * DELTA_T

		// check if speed is too low
		if v - 3.0 <= 1e-2 {
			return -1
		}

		// update distance
		distance = distance + v * DELTA_T / 60.0

		// update power
		watts = watts - D_WATTS * DELTA_T

		// update time
		t = t + DELTA_T
	}

	return int(math.Round(t))
}