import Node from "./node.js";

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  // Remove duplicates + sort
  prepareArray(array) {
    return [...new Set(array)].sort((a, b) => a - b);
  }

  buildTree(array) {
    const sorted = this.prepareArray(array);

    const build = (arr, start, end) => {
      if (start > end) return null;

      const mid = Math.floor((start + end) / 2);
      const root = new Node(arr[mid]);

      root.left = build(arr, start, mid - 1);
      root.right = build(arr, mid + 1, end);

      return root;
    };

    return build(sorted, 0, sorted.length - 1);
  }

  insert(value, node = this.root) {
    if (!node) return new Node(value);

    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else if (value > node.data) {
      node.right = this.insert(value, node.right);
    }

    return node;
  }

  delete(value, node = this.root) {
    if (!node) return null;

    if (value < node.data) {
      node.left = this.delete(value, node.left);
    } else if (value > node.data) {
      node.right = this.delete(value, node.right);
    } else {
      // Node found

      if (!node.left) return node.right;
      if (!node.right) return node.left;

      // Two children
      let minNode = node.right;
      while (minNode.left) {
        minNode = minNode.left;
      }

      node.data = minNode.data;
      node.right = this.delete(minNode.data, node.right);
    }

    return node;
  }

  find(value, node = this.root) {
    if (!node) return null;
    if (value === node.data) return node;

    if (value < node.data) return this.find(value, node.left);
    return this.find(value, node.right);
  }

  levelOrder(callback) {
    if (!callback) throw new Error("Callback required");

    const queue = [];
    queue.push(this.root);

    while (queue.length) {
      const current = queue.shift();
      callback(current);

      if (current.left) queue.push(current.left);
      if (current.right) queue.push(current.right);
    }
  }

  inOrder(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;

    this.inOrder(callback, node.left);
    callback(node);
    this.inOrder(callback, node.right);
  }

  preOrder(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;

    callback(node);
    this.preOrder(callback, node.left);
    this.preOrder(callback, node.right);
  }

  postOrder(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;

    this.postOrder(callback, node.left);
    this.postOrder(callback, node.right);
    callback(node);
  }

  height(node) {
    if (!node) return -1;

    return 1 + Math.max(this.height(node.left), this.height(node.right));
  }

  depth(value, node = this.root, depth = 0) {
    if (!node) return undefined;
    if (node.data === value) return depth;

    if (value < node.data)
      return this.depth(value, node.left, depth + 1);

    return this.depth(value, node.right, depth + 1);
  }

  isBalanced(node = this.root) {
    if (!node) return true;

    const leftHeight = this.height(node.left);
    const rightHeight = this.height(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return (
      this.isBalanced(node.left) &&
      this.isBalanced(node.right)
    );
  }

  rebalance() {
    const values = [];
    this.inOrder((node) => values.push(node.data));
    this.root = this.buildTree(values);
  }
}

export default Tree;