/*
 * Additive number is a string whose digits can form an additive sequence.
 * 
 * Except for the first two numbers, each subsequent number in the sequence 
 * must be the sum of the preceding two.
 * 
 * Example: "112358" is an additive number because the digits can form 
 * an additive sequence: 1, 1, 2, 3, 5, 8
 * (1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8)
 * 
 * Write a function that takes in a string and returns all the numbers 
 * that make up the sequence.
 * 
 * Note: Numbers in the additive sequence cannot have leading zeros, 
 * so sequences like 1, 2, 03 or 1, 02, 3 are invalid.
 * 
 * Examples:
 * findAdditiveNumbers('112358') === ['1','1','2','3','5','8']
 * findAdditiveNumbers('199100199') === ['1','99','100','199']
 * findAdditiveNumbers('1023') === []
 * findAdditiveNumbers('112356') === [] // 6 != 5+3
 */

function findAdditiveNumbers(num) {
  
}