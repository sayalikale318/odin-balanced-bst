# Balanced Binary Search Tree
A complete implementation of a **Balanced Binary Search Tree (BST)** in JavaScript.
This project builds a balanced tree from an array, supports common BST operations, checks whether the tree is balanced, and can rebalance it when necessary.

---

## Features
* Build a balanced BST from an array
* Insert values
* Delete values
* Find nodes
* Tree traversals:
  * Level Order
  * In Order
  * Pre Order
  * Post Order
* Height calculation
* Depth calculation
* Balance checking (for every node)
* Rebalancing an unbalanced tree
* Driver script to demonstrate full functionality

---

## Project Structure
```
balanced-bst/
│
├── src/
│   ├── node.js
│   ├── tree.js
│   └── driver.js
│
├── package.json
└── README.md
```

---

## Installation
Clone the repository:

```bash
git clone https://github.com/your-username/balanced-bst.git
cd balanced-bst
```

Install dependencies (if needed):
```bash
npm install
```

If using ES modules, make sure your `package.json` includes:
```json
"type": "module"
```

---

## Running the Project
Run the driver script:
```bash
node src/driver.js
```

This will:
1. Generate a random array of numbers less than 100
2. Build a balanced BST
3. Confirm the tree is balanced
4. Print traversals (level, pre, post, in order)
5. Insert large values to unbalance the tree
6. Confirm it is unbalanced
7. Rebalance the tree
8. Confirm it is balanced again
9. Print traversals again

---

## API Overview

## `new Tree(array)`

Creates a balanced BST from an array.
Duplicates are removed automatically.

---

### Core Methods

#### `insert(value)`

Inserts a value while maintaining BST rules.

#### `delete(value)`

Removes a value from the tree.

#### `find(value)`

Returns the node containing the value or `null`.

---

### Traversals

Each traversal accepts a callback function.

* `levelOrder(callback)`
* `inOrder(callback)`
* `preOrder(callback)`
* `postOrder(callback)`

Example:

```js
tree.inOrder(node => console.log(node.data));
```

---

### Utility Methods

#### `height(node)`

Returns the height of a node.

#### `depth(value)`

Returns the number of edges from the node to the root.
Returns `undefined` if the value is not found.

#### `isBalanced()`

Checks if the tree is balanced.
A tree is balanced if for every node, the height difference between left and right subtrees is no more than 1.

#### `rebalance()`

Rebuilds the tree into a balanced BST using in-order traversal values.

---

## Balance Logic

The tree checks balance at every node, not just the root.

Common mistake:
Only checking the root’s left and right heights is not enough.
Balance must be verified recursively for the entire tree.

---

## Example Output

```
Is Balanced? true

Level Order: [...]
Pre Order: [...]
Post Order: [...]
In Order: [...]

After inserting large values...
Is Balanced? false

After Rebalancing...
Is Balanced? true
```

---

## Concepts Covered

* Binary Search Trees
* Recursion
* Tree Traversals (BFS & DFS)
* Height vs Depth
* Tree balancing
* Time complexity awareness (O(log n) vs O(n))

---

## Future Improvements

* Add unit tests
* Add visualization (prettyPrint)
* Convert to TypeScript
* Add performance benchmarks
