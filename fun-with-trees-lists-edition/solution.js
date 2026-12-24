// Solution
function flatten(node) {
  const values = new Set();
  
  function traverse(treeNode) {
    if (!treeNode) return;
    
    let listNode = treeNode.value;
    while (listNode) {
      values.add(listNode.data);
      listNode = listNode.next;
    }
    
    traverse(treeNode.left);
    traverse(treeNode.right);
  }
  
  traverse(node);
  
  const sortedValues = Array.from(values).sort((a, b) => a - b);
  
  if (sortedValues.length === 0) return null;
  
  let head = new ListNode(sortedValues[0]);
  let current = head;
  
  for (let i = 1; i < sortedValues.length; i++) {
    current.next = new ListNode(sortedValues[i]);
    current = current.next;
  }
  
  return head;
}