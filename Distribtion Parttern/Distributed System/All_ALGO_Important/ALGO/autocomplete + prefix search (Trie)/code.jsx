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