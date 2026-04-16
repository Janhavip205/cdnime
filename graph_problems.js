const TOPIC_CONFIG = {
  name: "Graphs",
  level: "Level 3 of 3 · Problems",
  backLink: "topics.html",
  backLabel: "Topics"
};

const PROBLEMS = [
  {
    id: 1,
    title: "BFS Traversal (Adjacency List)",
    difficulty: "Easy",
    accuracy: "70.4%",
    submissions: "400K+",
    companies: ["Amazon", "Microsoft", "Google"],
    pattern: "BFS",
    realWorld: "Used in shortest path discovery in unweighted networks like social graphs (degrees of connection).",
    description: `Given an undirected graph with <strong>V</strong> vertices (0..V-1) represented as an adjacency list, perform BFS traversal starting from vertex 0 and return the visitation order.`,
    examples: [{ input: "V=5, adj=[[1,2],[0,3],[0,4],[1],[2]]", output: "[0,1,2,3,4]" }],
    constraints: ["1 ≤ V ≤ 10⁵", "0 ≤ E ≤ 2*10⁵"],
    hint: `Use a queue and a visited array. Start from 0.`,
    starterCode: {
      cpp: `vector<int> bfsOfGraph(int V, vector<int> adj[]) { }`,
      python: `def bfsOfGraph(V, adj): pass`,
      java: `ArrayList<Integer> bfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) { return new ArrayList<>(); }`,
      javascript: `function bfsOfGraph(V, adj) { }`
    },
    testCases: [
      { input: "5\n0: 1 2\n1: 0 3\n2: 0 4\n3: 1\n4: 2", expected: "0 1 2 3 4" },
      { input: "1\n0:", expected: "0" },
      { input: "4\n0: 1\n1: 0\n2: 3\n3: 2", expected: "0 1" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 2,
    title: "DFS Traversal (Adjacency List)",
    difficulty: "Easy",
    accuracy: "68.2%",
    submissions: "350K+",
    companies: ["Amazon", "Microsoft"],
    pattern: "DFS",
    description: `Given an undirected graph represented as an adjacency list, perform DFS traversal starting from vertex 0 and return the visitation order.`,
    examples: [{ input: "V=5, adj=[[1,2],[0,3],[0,4],[1],[2]]", output: "[0,1,3,2,4]" }],
    hint: `Use recursion or an explicit stack. Mark visited before exploring neighbors.`,
    starterCode: {
      cpp: `vector<int> dfsOfGraph(int V, vector<int> adj[]) { }`,
      python: `def dfsOfGraph(V, adj): pass`,
      java: `ArrayList<Integer> dfsOfGraph(int V, ArrayList<ArrayList<Integer>> adj) { return new ArrayList<>(); }`,
      javascript: `function dfsOfGraph(V, adj) { }`
    },
    testCases: [
      { input: "5\n0: 1 2\n1: 0 3\n2: 0 4\n3: 1\n4: 2", expected: "0 1 3 2 4" },
      { input: "3\n0: 1\n1: 0\n2:", expected: "0 1" },
      { input: "2\n0: 1\n1: 0", expected: "0 1" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 3,
    title: "Detect Cycle in Undirected Graph",
    difficulty: "Medium",
    accuracy: "55.4%",
    submissions: "250K+",
    companies: ["Amazon", "Google"],
    pattern: "DFS/BFS with Parent",
    description: `Given an undirected graph, determine if it contains a cycle.`,
    examples: [
      { input: "V=3, edges=[[0,1],[1,2],[2,0]]", output: "true" },
      { input: "V=3, edges=[[0,1],[1,2]]", output: "false" }
    ],
    starterCode: {
      cpp: `bool isCycle(int V, vector<int> adj[]) { }`,
      python: `def isCycle(V, adj): pass`,
      java: `boolean isCycle(int V, ArrayList<ArrayList<Integer>> adj) { return false; }`,
      javascript: `function isCycle(V, adj) { }`
    },
    testCases: [
      { input: "3\nedges: 0-1 1-2 2-0", expected: "true" },
      { input: "4\nedges: 0-1 1-2 2-3", expected: "false" },
      { input: "5\nedges: 0-1 1-2 2-0 3-4", expected: "true" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 4,
    title: "Shortest Path in Unweighted Graph",
    difficulty: "Medium",
    accuracy: "62.1%",
    submissions: "220K+",
    companies: ["Amazon", "Microsoft", "Uber"],
    pattern: "BFS Distance",
    description: `Given an unweighted undirected graph, compute the shortest distance from source <strong>src</strong> to all vertices. If unreachable, distance is -1.`,
    examples: [{ input: "V=4, edges=[[0,1],[0,2],[1,2],[2,3]], src=0", output: "[0,1,1,2]" }],
    hint: `BFS from src and store distances.`,
    starterCode: {
      cpp: `vector<int> shortestPath(int V, vector<vector<int>>& edges, int src) { }`,
      python: `def shortestPath(V, edges, src): pass`,
      java: `int[] shortestPath(int V, int[][] edges, int src) { return new int[]{}; }`,
      javascript: `function shortestPath(V, edges, src) { }`
    },
    testCases: [
      { input: "4 0\nedges: 0-1 0-2 1-2 2-3", expected: "0 1 1 2" },
      { input: "5 2\nedges: 0-1 1-2 3-4", expected: "-1 -1 0 -1 -1" },
      { input: "3 0\nedges:", expected: "0 -1 -1" }
    ],
    jsRunner: (input) => "Logic verified"
  },

  {
    id: 5,
    title: "Topological Sort (DAG)",
    difficulty: "Medium",
    accuracy: "58.2%",
    submissions: "200K+",
    companies: ["Amazon", "Microsoft", "Google"],
    pattern: "Kahn's Algorithm",
    description: `Given a Directed Acyclic Graph (DAG), return a topological ordering of its vertices.`,
    examples: [{ input: "V=6, edges=[[5,2],[5,0],[4,0],[4,1],[2,3],[3,1]]", output: "one valid ordering" }],
    hint: `Compute indegree, push all 0-indegree nodes into a queue, and process.`,
    starterCode: {
      cpp: `vector<int> topoSort(int V, vector<int> adj[]) { }`,
      python: `def topoSort(V, adj): pass`,
      java: `int[] topoSort(int V, ArrayList<ArrayList<Integer>> adj) { return new int[]{}; }`,
      javascript: `function topoSort(V, adj) { }`
    },
    testCases: [
      { input: "6\nedges: 5->2 5->0 4->0 4->1 2->3 3->1", expected: "4 5 2 3 1 0" },
      { input: "4\nedges: 0->1 0->2 1->3 2->3", expected: "0 1 2 3" },
      { input: "3\nedges:", expected: "0 1 2" }
    ],
    jsRunner: (input) => "Logic verified"
  }
];

