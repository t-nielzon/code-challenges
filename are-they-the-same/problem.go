/*
Given two arrays a and b write a function Comp(a, b) that checks whether
the two arrays have the "same" elements, with the same multiplicities
(the multiplicity of a member is the number of times it appears).
"Same" means, here, that the elements in b are the elements in a squared,
regardless of the order.

Examples:
a = [121, 144, 19, 161, 19, 144, 19, 11]  
b = [121, 14641, 20736, 361, 25921, 361, 20736, 361]
comp(a, b) returns true because each element in b is the square of
some element in a, with the same multiplicities.

a = [121, 144, 19, 161, 19, 144, 19, 11]  
b = [132, 14641, 20736, 361, 25921, 361, 20736, 361]
comp(a, b) returns false because 132 is not the square of any element in a.

Remarks:
- a or b might be [] (empty).
- a or b might be nil. If a or b are nil, return false.
*/

package main

func Comp(a []int, b []int) bool {
	return false
}