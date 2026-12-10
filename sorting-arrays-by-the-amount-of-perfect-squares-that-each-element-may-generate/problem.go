// problem.go
/*
Sorting Arrays by the Amount of Perfect Squares that Each Element May Generate

You will be given an array of positive integers. The array should be sorted by
the amount of distinct perfect squares that can be generated from each number
by permuting its digits.

E.g.: arr = [715, 112, 136, 169, 144]

Number   Perfect Squares w/ its Digits   Amount
 715                -                       0
 112               121                      1
 136               361                      1
 169           169, 196, 961                3
 144             144, 441                   2

Output: [169, 144, 112, 136, 715]

When two or more numbers have the same amount of perfect squares, sort by
their values in ascending order.

Examples:
  sort_by_perfsq([715, 112, 136, 169, 144]) == [169, 144, 112, 136, 715]
  sort_by_perfsq([234, 61, 16, 441, 144, 728]) == [144, 441, 16, 61, 234, 728]
*/

package main

func SortByPerfsq(arr []int) []int {
	// TODO: implement
	return nil
}