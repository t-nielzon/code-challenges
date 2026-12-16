/*
Consider the sequence a(1) = 7, a(n) = a(n-1) + gcd(n, a(n-1)) for n >= 2:
7, 8, 9, 10, 15, 18, 19, 20, 21, 22, 33, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 69, 72, 73...

Take differences between successive elements to get sequence g:
1, 1, 1, 5, 3, 1, 1, 1, 1, 11, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 23, 3, 1...

Add 1 at the head of g:
1, 1, 1, 1, 5, 3, 1, 1, 1, 1, 11, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 23, 3, 1...

Removing the 1s gives sequence p containing primes:
5, 3, 11, 3, 23, 3...

Tasks:
1. countOnes(n): returns the number of 1s in gn(n)
2. maxPn(n): returns the biggest prime of the first n distinct primes in p
3. anOverAverage(n): returns the average of a(i)/i for indices where g(i) != 1
*/

func countOnes(n int) int {
	return 0
}

func maxPn(n int) int {
	return 0
}

func anOverAverage(n int) int {
	return 0
}