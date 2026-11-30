⚙️ 1. Consistent Hashing (Sharding Pattern)
📌 Used in:
Redis cluster routing
MongoDB sharding
API load distribution
🧠 Pattern idea

Map:

key → hash ring → node

✅ Node.js Implementation
import crypto from "crypto";

class ConsistentHash {
  constructor(nodes = [], replicas = 100) {
    this.replicas = replicas;
    this.ring = new Map();
    this.sortedKeys = [];

    nodes.forEach(node => this.addNode(node));
  }

  hash(value) {
    return parseInt(
      crypto.createHash("md5").update(value).digest("hex").slice(0, 8),
      16
    );
  }

  addNode(node) {
    for (let i = 0; i < this.replicas; i++) {
      const key = this.hash(node + ":" + i);
      this.ring.set(key, node);
      this.sortedKeys.push(key);
    }
    this.sortedKeys.sort((a, b) => a - b);
  }

  getNode(key) {
    const hash = this.hash(key);

    for (let nodeHash of this.sortedKeys) {
      if (hash <= nodeHash) {
        return this.ring.get(nodeHash);
      }
    }

    return this.ring.get(this.sortedKeys[0]);
  }
}

💡 Where you say this in interview:

“Used for Redis cluster sharding and stateless service routing”