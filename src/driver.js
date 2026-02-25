import Tree from "./tree.js";

function randomArray(size = 15) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 100)
  );
}

function printTraversal(name, tree, method) {
  const values = [];
  tree[method]((node) => values.push(node.data));
  console.log(`${name}:`, values);
}

const tree = new Tree(randomArray());

console.log("Is Balanced?", tree.isBalanced());

printTraversal("Level Order", tree, "levelOrder");
printTraversal("Pre Order", tree, "preOrder");
printTraversal("Post Order", tree, "postOrder");
printTraversal("In Order", tree, "inOrder");

// Unbalance
tree.insert(150);
tree.insert(160);
tree.insert(170);
tree.insert(180);

console.log("\nAfter inserting large values...");
console.log("Is Balanced?", tree.isBalanced());

// Rebalance
tree.rebalance();

console.log("\nAfter Rebalancing...");
console.log("Is Balanced?", tree.isBalanced());

printTraversal("Level Order", tree, "levelOrder");
printTraversal("Pre Order", tree, "preOrder");
printTraversal("Post Order", tree, "postOrder");
printTraversal("In Order", tree, "inOrder");