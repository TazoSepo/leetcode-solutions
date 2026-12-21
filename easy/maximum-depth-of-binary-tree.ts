class TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
  }
}

function dfs(node: TreeNode) {
  let maxLength = 1;
  let currLength = 1;

  function traverseNode(node: TreeNode) {
    if (node.left) {
      currLength++;
      traverseNode(node.left);
    }
    if (node.right) {
      currLength++;
      traverseNode(node.right);
    }
    if (!node.left && !node.right) {
      if (currLength > maxLength) {
        maxLength = currLength;
        currLength--;
      }
    }
  }

  traverseNode(node);

  return maxLength;
}

function maxDepth(root: TreeNode | null): number {
  if (!root?.left && !root?.right) {
    return 0;
  }

  return dfs(root);
}
