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

function dfs(root: TreeNode): number[] {
  let res: number[] = [];

  function traverseNode(node: TreeNode) {
    if (node.left) traverseNode(node.left);
    if (node.right) traverseNode(node.right);
    if (!node.left && !node.right) res.push(node.val);
  }

  traverseNode(root);

  return res;
}

function leafSimilar(root1: TreeNode | null, root2: TreeNode | null): boolean {
  let res1 = dfs(root1);
  let res2 = dfs(root2);

  if (res1.length !== res2.length) return false;

  for (let i = 0; i < res1.length; i++) {
    if (res1[i] !== res2[i]) return false;
  }

  return true;
}
