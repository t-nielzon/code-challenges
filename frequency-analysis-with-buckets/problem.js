/*
Frequency Analysis With Buckets

Given an input array (arr) of positive integers, the objective is to return an output array 
where each index represents the amount of times an element appeared (frequency) in the input array.

More specifically, the element at each index of the output array will be an array (bucket) 
containing integers that appeared index-amount-of-times.

Otherwise, slot nulls where appropriate. A valid array will always be provided.

If an array of [1,2,3,4,4,5,5,5] is passed in, the expected output should be: 
[null, [1,2,3], [4], [5], null, null, null, null, null].

Examples:
bucketize([2,2,4,4,6,6,9,9,9,9]) ===> [null, null, [2,4,6], null, [9], null, null, null, null, null, null];
bucketize([3,3,3,3,2]) =============> [null, [2], null, null, [3], null];
bucketize([5,5,5,5,5]) =============> [null, null, null, null, null, [5]];
bucketize([77,3,40,40,40]) =========> [null, [3,77], null, [40], null, null];
bucketize([16,7,5,3,6,23]) =========> [null, [3,5,6,7,16,23], null, null, null, null, null];
*/

function bucketize(arr) {
  
}