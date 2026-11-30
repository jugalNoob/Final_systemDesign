Autocomplete + prefix search is one of the most common real-world system design problems (Google search box, e-commerce search, IDE suggestions).

Let’s break it down cleanly and practically.

🧠 1. What is Prefix Search?
👉 Simple idea:

Find all words that start with a prefix.

Example:

Input: "app"
Output: ["apple", "app", "application"]
🌳 2. What is a Trie (Prefix Tree)?
👉 Trie

A Trie stores words character by character in a tree.

📦 Example words:
apple
app
bat
🌳 Structure:
        root
       /    \
      a      b
      |      |
      p      a
      |      |
      p      t
     / \
    l   (end)
    |
    e
Key idea:
Each path = a word
Fast prefix lookup
⚡ 3. Why Trie is used?
❌ Normal approach:
array.filter(word => word.startsWith(prefix))

→ O(n) slow for millions of words ❌

✅ Trie:
Insert → O(word length)
Search → O(prefix length)

👉 Very fast ⚡

🚀 4. Basic Trie Implementation (Node.js)
📦 Trie Node
class TrieNode {
  constructor() {
    this.children = {};
    this.isEnd = false;
  }
}
📦 Trie Class
class Trie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word) {
    let node = this.root;

    for (let char of word) {
      if (!node.children[char]) {
        node.children[char] = new TrieNode();
      }
      node = node.children[char];
    }

    node.isEnd = true;
  }

  searchPrefix(prefix) {
    let node = this.root;

    for (let char of prefix) {
      if (!node.children[char]) return null;
      node = node.children[char];
    }

    return node;
  }

  getWordsFromNode(node, prefix, results) {
    if (node.isEnd) results.push(prefix);

    for (let char in node.children) {
      this.getWordsFromNode(
        node.children[char],
        prefix + char,
        results
      );
    }
  }

  autocomplete(prefix) {
    const node = this.searchPrefix(prefix);
    if (!node) return [];

    const results = [];
    this.getWordsFromNode(node, prefix, results);

    return results;
  }
}
🔥 Usage
const trie = new Trie();

trie.insert("apple");
trie.insert("app");
trie.insert("application");
trie.insert("bat");

console.log(trie.autocomplete("app"));
// ["app", "apple", "application"]
⚡ 5. Real Autocomplete Features (IMPORTANT)

Basic Trie is not enough. Real systems add:

🔥 A. Ranking (Top suggestions)

Store frequency:

node.count += 1;

Return:

Top 5 most searched
⚡ B. Limit Results (Top-K)

Don’t return all words → only top 5

🧠 C. Store Suggestions at Each Node

Optimization:

Each node keeps top suggestions
Avoid DFS every time
🌍 6. SYSTEM DESIGN (REAL ARCHITECTURE)
High-level:
User Typing → API → Autocomplete Service → Trie / Redis → Results
Production Design:
Client
  ↓
API Gateway
  ↓
Autocomplete Service
  ↓
Redis (cache hot prefixes)
  ↓
Search Index (Trie / Elasticsearch)
⚡ 7. SCALING PROBLEMS
❌ Problem 1: Trie too big (millions of words)
✅ Solution:
Shard by first letter
a-m → server1
n-z → server2
❌ Problem 2: High traffic
✅ Solution:
Cache popular queries in Redis
❌ Problem 3: Real-time updates
✅ Solution:
Kafka pipeline:
User search → Kafka → Update Trie
🔥 8. REAL-WORLD USAGE

Used in:

Google search suggestions
Amazon product search
IDE autocomplete (VS Code)
🧠 9. Interview Answer (Short Version)

If asked:

“How would you design autocomplete?”

Answer:

“I’d use a Trie data structure for efficient prefix lookup. Each node stores top-k suggestions for fast retrieval. For scaling, I’d shard the Trie, cache hot queries in Redis, and update suggestions asynchronously using Kafka.”

💥 10. Expert-Level Insight

Trie solves:

Fast prefix search

But real system adds:

Ranking
Caching
Distributed scaling