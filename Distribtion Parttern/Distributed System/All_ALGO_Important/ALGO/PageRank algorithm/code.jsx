💻 6. Code Implementation (Node.js)
function pageRank(graph, iterations = 20, d = 0.85) {
  const pages = Object.keys(graph);
  const N = pages.length;

  let ranks = {};

  // Step 1: Initialize
  pages.forEach((p) => (ranks[p] = 1 / N));

  // Step 2: Iterate
  for (let i = 0; i < iterations; i++) {
    let newRanks = {};

    pages.forEach((page) => {
      let sum = 0;

      for (let p of pages) {
        if (graph[p].includes(page)) {
          sum += ranks[p] / graph[p].length;
        }
      }

      newRanks[page] = (1 - d) / N + d * sum;
    });

    ranks = newRanks;
  }

  return ranks;
}
🔥 Usage
const graph = {
  A: ["B", "C"],
  B: ["C"],
  C: ["A"],
};

console.log(pageRank(graph));