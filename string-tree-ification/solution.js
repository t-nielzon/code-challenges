function treeify(str) {
    function buildTree(value, isRoot) {
        const node = {
            value: value,
            type: isRoot ? "root" : (value.length === 1 ? "leaf" : "node")
        };
        
        if (value.length > 1) {
            const midpoint = Math.floor(value.length / 2);
            const left = value.slice(0, midpoint);
            const right = value.slice(midpoint);
            node.left = buildTree(left, false);
            node.right = buildTree(right, false);
        }
        
        return node;
    }
    
    return buildTree(str, true);
}