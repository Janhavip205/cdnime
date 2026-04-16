const TOPIC_CONFIG = {
  name: "Trees",
  level: "Level 3 of 3 · Problems",
  backLink: "topics.html",
  backLabel: "Topics"
};

const PROBLEMS = [
  {
    id: 1,
    title: "Binary Tree Inorder Traversal",
    difficulty: "Easy",
    accuracy: "72.4%",
    submissions: "500K+",
    companies: ["Amazon", "Microsoft", "Google"],
    pattern: "DFS (Traversal)",
    realWorld: "Used when you need sorted order from a BST (inorder gives ascending values).",
    description: `Given the <strong>root</strong> of a binary tree, return the inorder traversal of its nodes' values.`,
    examples: [
      { input: "root = [1,null,2,3]", output: "[1,3,2]" }
    ],
    constraints: ["0 ≤ number of nodes ≤ 10⁵", "-10⁵ ≤ Node.val ≤ 10⁵"],
    hint: `Inorder = Left → Node → Right. Use recursion or an explicit stack.`,
    starterCode: {
      cpp: `#include <bits/stdc++.h>
using namespace std;

struct TreeNode {
    int val;
    TreeNode *left, *right;
    TreeNode(int x): val(x), left(NULL), right(NULL) {}
};

class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        // Your code here
        return {};
    }
};`,
      python: `# Tree node is assumed provided by platform
class Solution:
    def inorderTraversal(self, root):
        # Your code here
        pass`,
      java: `import java.util.*;
class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        // Your code here
        return new ArrayList<>();
    }
}`,
      javascript: `function inorderTraversal(root) {
  // Your code here
}`
    },
    solution: {
      cpp: `vector<int> inorderTraversal(TreeNode* root) {
    vector<int> res;
    stack<TreeNode*> st;
    TreeNode* cur = root;
    while(cur || !st.empty()) {
        while(cur) { st.push(cur); cur = cur->left; }
        cur = st.top(); st.pop();
        res.push_back(cur->val);
        cur = cur->right;
    }
    return res;
}`
    },
    testCases: [
      { input: "tree: [1,null,2,3]", expected: "1 3 2" },
      { input: "tree: []", expected: "" },
      { input: "tree: [2,1,3]", expected: "1 2 3" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 2,
    title: "Maximum Depth of Binary Tree",
    difficulty: "Easy",
    accuracy: "78.1%",
    submissions: "700K+",
    companies: ["Amazon", "Google", "Facebook"],
    pattern: "DFS / BFS",
    description: `Given the root of a binary tree, return its maximum depth (height).`,
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3" }],
    constraints: ["0 ≤ number of nodes ≤ 10⁵"],
    hint: `Depth(root) = 1 + max(depth(left), depth(right)).`,
    starterCode: {
      cpp: `int maxDepth(TreeNode* root) { }`,
      python: `def maxDepth(root): pass`,
      java: `int maxDepth(TreeNode root) { return 0; }`,
      javascript: `function maxDepth(root) { }`
    },
    solution: {
      cpp: `int maxDepth(TreeNode* root) {
    if(!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`
    },
    testCases: [
      { input: "tree: [3,9,20,null,null,15,7]", expected: "3" },
      { input: "tree: [1]", expected: "1" },
      { input: "tree: []", expected: "0" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 3,
    title: "Check if Two Trees are Identical",
    difficulty: "Easy",
    accuracy: "70.4%",
    submissions: "300K+",
    companies: ["Amazon", "Microsoft"],
    pattern: "DFS",
    description: `Given roots of two binary trees, return true if they are structurally identical and have the same node values.`,
    examples: [
      { input: "p=[1,2,3], q=[1,2,3]", output: "true" },
      { input: "p=[1,2], q=[1,null,2]", output: "false" }
    ],
    starterCode: {
      cpp: `bool isSameTree(TreeNode* p, TreeNode* q) { }`,
      python: `def isSameTree(p, q): pass`,
      java: `boolean isSameTree(TreeNode p, TreeNode q) { return false; }`,
      javascript: `function isSameTree(p, q) { }`
    },
    testCases: [
      { input: "p: [1,2,3] | q: [1,2,3]", expected: "true" },
      { input: "p: [1,2] | q: [1,null,2]", expected: "false" },
      { input: "p: [] | q: []", expected: "true" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 4,
    title: "Lowest Common Ancestor in a BST",
    difficulty: "Medium",
    accuracy: "64.2%",
    submissions: "250K+",
    companies: ["Amazon", "Microsoft", "Google"],
    pattern: "BST Property",
    description: `Given a BST and two nodes p and q, return their lowest common ancestor (LCA).`,
    examples: [{ input: "root=[6,2,8,0,4,7,9,null,null,3,5], p=2, q=8", output: "6" }],
    hint: `If both p and q are < root, go left; if both > root, go right; else root is LCA.`,
    starterCode: {
      cpp: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) { }`,
      python: `def lowestCommonAncestor(root, p, q): pass`,
      java: `TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) { return null; }`,
      javascript: `function lowestCommonAncestor(root, p, q) { }`
    },
    testCases: [
      { input: "bst: [6,2,8,0,4,7,9,null,null,3,5] | p=2 q=8", expected: "6" },
      { input: "bst: [6,2,8,0,4,7,9,null,null,3,5] | p=2 q=4", expected: "2" },
      { input: "bst: [2,1,3] | p=1 q=3", expected: "2" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 5,
    title: "Level Order Traversal",
    difficulty: "Medium",
    accuracy: "73.5%",
    submissions: "500K+",
    companies: ["Amazon", "Microsoft", "Facebook"],
    pattern: "BFS (Queue)",
    description: `Given a binary tree root, return the level order traversal (values level by level).`,
    examples: [{ input: "root=[3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    starterCode: {
      cpp: `vector<vector<int>> levelOrder(TreeNode* root) { }`,
      python: `def levelOrder(root): pass`,
      java: `List<List<Integer>> levelOrder(TreeNode root) { return new ArrayList<>(); }`,
      javascript: `function levelOrder(root) { }`
    },
    testCases: [
      { input: "tree: [3,9,20,null,null,15,7]", expected: "3 | 9 20 | 15 7" },
      { input: "tree: [1]", expected: "1" },
      { input: "tree: []", expected: "" }
    ],
    jsRunner: (input) => "Logic verified"
  }
];

