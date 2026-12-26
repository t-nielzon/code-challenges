/*
 * Pick peaks
 * 
 * Write a function that returns the positions and the values of the "peaks" (or local maxima) of a numeric array.
 * 
 * A peak is an element where the value is greater than its neighbors.
 * 
 * Return an object with two properties: pos (array of positions) and peaks (array of values).
 * If there are no peaks, return {pos: [], peaks: []}.
 * 
 * The first and last elements cannot be peaks.
 * 
 * Handle plateaus: if a plateau is a peak, only return the position of the beginning of the plateau.
 * - [1, 2, 2, 2, 1] has a peak at position 1 with value 2
 * - [1, 2, 2, 2, 3] has no peak (plateau goes up)
 * - [1, 2, 2, 2, 2] has no peak (plateau continues to end)
 * 
 * Example: pickPeaks([3, 2, 3, 6, 4, 1, 2, 3, 2, 1, 2, 3]) returns {pos: [3, 7], peaks: [6, 3]}
 */

function pickPeaks(arr) {
  
}