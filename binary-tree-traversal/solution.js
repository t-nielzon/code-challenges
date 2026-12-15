// solution.js

function preorder(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    result.push(node.data);
    traverse(node.left);
    traverse(node.right);
  }
  
  traverse(root);
  return result;
}

function inorder(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    traverse(node.left);
    result.push(node.data);
    traverse(node.right);
  }
  
  traverse(root);
  return result;
}

function postorder(root) {
  const result = [];
  
  function traverse(node) {
    if (!node) return;
    traverse(node.left);
    traverse(node.right);
    result.push(node.data);
  }
  
  traverse(root);
  return result;
}