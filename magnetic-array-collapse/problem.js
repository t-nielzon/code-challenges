/*
 * Magnetic Array Collapse (6 kyu)
 * 
 * You are given an array of non-zero integers representing magnetic particles moving along a 1D track.
 * 
 * The sign (+/-) represents the particle's polarity.
 * The absolute value represents the particle's mass.
 * 
 * Process the input array left to right, inserting each particle into the chamber.
 * Particles with the same polarity repel (stay separate).
 * Particles with opposite polarity collide:
 *   - Different masses: heavier absorbs lighter, resulting mass = |a| - |b|, polarity of heavier
 *   - Equal masses: fuse into mass |a| + |b| with the incoming particle's polarity
 * 
 * Chain reactions continue leftward until stable.
 * 
 * Return the final stable array of particles.
 */

function collapseMagnets(arr) {
  // Your solution here
}