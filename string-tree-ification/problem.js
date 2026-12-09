// String tree-ification
//
// Write a function that takes in a nonempty string and converts it into a binary tree object.
//
// Rules:
// * A leaf of the tree is a node of length 1
// * If the node is not a leaf, split the string in half at the middle
//   * If the length is odd, the right half includes the middle character
// * Every node has a 'value' property with the string value
// * Every node has a 'type' property:
//   * "root" for the original input
//   * "leaf" for single characters
//   * "node" for anything else
// * Non-leaf nodes have 'left' and 'right' properties pointing to children

function treeify(str) {
    // Your solution here
}