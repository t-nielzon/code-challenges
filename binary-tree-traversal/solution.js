// solution.js
function preOrder(node) {
  if (!node) return [];
  const result = [];
  result.push(node.data);
  result.push(...preOrder(node.left));
  result.push(...preOrder(node.right));
  return result;
}

function inOrder(node) {
  if (!node) return [];
  const result = [];
  result.push(...inOrder(node.left));
  result.push(node.data);
  result.push(...inOrder(node.right));
  return result;
}

function postOrder(node) {
  if (!node) return [];
  const result = [];
  result.push(...postOrder(node.left));
  result.push(...postOrder(node.right));
  result.push(node.data);
  return result;
}