function preOrder(node) {
  if (node === undefined) return [];
  const result = [node.data];
  if (node.left !== undefined) result.push(...preOrder(node.left));
  if (node.right !== undefined) result.push(...preOrder(node.right));
  return result;
}

function inOrder(node) {
  if (node === undefined) return [];
  const result = [];
  if (node.left !== undefined) result.push(...inOrder(node.left));
  result.push(node.data);
  if (node.right !== undefined) result.push(...inOrder(node.right));
  return result;
}

function postOrder(node) {
  if (node === undefined) return [];
  const result = [];
  if (node.left !== undefined) result.push(...postOrder(node.left));
  if (node.right !== undefined) result.push(...postOrder(node.right));
  result.push(node.data);
  return result;
}