class BinarySearchTree {
  root: TreeNode | null;

  constructor(node?: TreeNode) {
    node ? (this.root = node) : (this.root = null);
  }

  dfs() {
    let q = [];
    let visited = [];

    if (!this.root) {
      return [];
    }

    q.push(this.root);

    while (q.length) {
      let current = q.shift();

      if (!current) {
        return null;
      }

      visited.push(current.val);

      if (current.left) q.push(current.left);
      if (current.right) q.push(current.right);
    }

    return visited;
  }

  insert(value: any) {
    let node = new TreeNode(value);

    if (!this.root) {
      this.root = node;
      return this;
    }

    let iter = this.root;

    while (iter) {
      if (value <= iter.val) {
        if (iter.left) {
          iter = iter.left;
        } else {
          iter.left = node;
          return this;
        }
      } else {
        if (iter.right) {
          iter = iter.right;
        } else {
          iter.right = node;
          return this;
        }
      }
    }
  }
}

class TreeNode {
  val: any;
  left: TreeNode | null;
  right: TreeNode | null;

  constructor(val?: any, left?: any, right?: any) {
    val ? (this.val = val) : (this.val = null);
    left ? (this.left = left) : (this.left = null);
    right ? (this.right = right) : (this.right = null);
  }
}

let bst = new BinarySearchTree();

bst.insert(8);
bst.insert(4);
bst.insert(10);

console.log(bst.dfs());

console.log(bst);
