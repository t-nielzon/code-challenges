package main

/*
The description is rather long but you are given all needed formulas (almost :-) )

John has bought a bike but before going mountain biking he wants us to do a few simulations.

He gathered information:
- His trip will consist of an ascent of dTot kilometers with an average slope of slope percent
- We suppose that: there is no wind, John's mass is constant MASS = 80 (kg), his power (generated at time t by pedaling and measured in watts)
  at the start of the trip is WATTS0 = 225 (watts)
- We don't take account of the rolling resistance
- When he starts climbing at t = 0 his initial speed (pushed start) is v0 (km/h)
- His initial acceleration gamma is 0.
- gamma is in km/h/min at time t. It is the number of kilometers per hour he gains or loses in the next minute.
- Our time step is DELTA_T = 1.0 / 60.0 (in minutes)

Physics:
- The speed at (t + DELTA_T) is given by (speed at t) + gamma * DELTA_T
- The distance at (t + DELTA_T) can be taken as (distance at t) + speed * DELTA_T / 60.0 where speed is calculated with the formula above
- Because of tiredness, he loses D_WATTS * DELTA_T of power at each DELTA_T.
- Calculation of acceleration: the acceleration has three components:
  1) On an ascent where the slope is slope the effect of earth gravity is given by:
     - GRAVITY_ACC * function(slope) (negative sign because it works against him)
  2) The air drag is:
     - DRAG * abs(v) * abs(v) / MASS, where v is his current speed (negative sign because it works against him)
  3) If his power and his speed are both strictly positive we add the thrust (by pedaling) which is:
     + G_THRUST * watts / (v * MASS), where watts is his current power (positive sign because it works for him)
- If the absolute value of the total acceleration is too low (< 1e-5), take it to be zero.
- If his speed v gets too low, John gives up: if v - 3.0 <= 1e-2, return -1

Physical Constants:
- GRAVITY_ACC = 9.81 * 3.6 * 60.0  // gravity acceleration
- DRAG = 60.0 * 0.3 / 3.6          // force applied by air on the cyclist
- DELTA_T = 1.0 / 60.0             // in minutes
- G_THRUST = 60 * 3.6 * 3.6        // pedaling thrust
- MASS = 80.0                      // biker's mass
- WATTS0 = 225.0                   // initial biker's power
- D_WATTS = 0.5                    // loss of power in W/mn

Task:
Write function temps(v0, slope, dTot) which returns as a rounded integer the time t in minutes needed to travel dTot.
If John gives up return -1.

Examples:
- temps(30, 5, 30) -> 114
- temps(30, 20, 30) -> -1
- temps(30, 8, 20) -> 110
*/

func temps(v0, slope, dTot float64) int {
	return 0
}