package main

/*
The Cyclist's Training - 5 kyu

John has bought a bike but before going mountain biking he wants us to do a few simulations.

He gathered information:
- His trip will consist of an ascent of dTot kilometers with an average slope of slope percent
- John's mass is constant MASS = 80 (kg)
- His power at the start of the trip is WATTS0 = 225 (watts)
- When he starts climbing at t = 0 his initial speed is v0 (km/h)
- His initial acceleration gamma is 0 (km/h/min)
- Time step is DELTA_T = 1.0 / 60.0 (in minutes)

Physics:
- Speed at (t + DELTA_T) = Speed at t + gamma * DELTA_T
- Distance at (t + DELTA_T) = Distance at t + speed * DELTA_T / 60.0
- Power loss: watts = watts - D_WATTS * DELTA_T
- Acceleration has three components:
  1) Gravity effect on ascent: -GRAVITY_ACC * function(slope)
  2) Air drag: -DRAG * abs(v) * abs(v) / MASS
  3) Thrust from pedaling: +G_THRUST * watts / (v * MASS) if watts > 0 and v > 0

Physical Constants:
GRAVITY_ACC = 9.81 * 3.6 * 60.0
DRAG = 60.0 * 0.3 / 3.6
DELTA_T = 1.0 / 60.0
G_THRUST = 60 * 3.6 * 3.6
MASS = 80.0
WATTS0 = 225.0
D_WATTS = 0.5

Task:
Write function temps(v0, slope, dTot) which returns the time in minutes needed to travel dTot.
If John gives up (speed too low), return -1.

Examples:
temps(30, 5, 30) -> 114
temps(30, 20, 30) -> -1
temps(30, 8, 20) -> 110
*/

func temps(v0, slope, dTot float64) int {
	// TODO: Implement the cyclist simulation
	return 0
}