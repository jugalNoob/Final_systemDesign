🟣 STEP 4 — SHARDING (DATA DISTRIBUTION)
🎯 Goal:

Scale horizontally

🧠 Idea:

Split data across nodes

⚙️ Example:
function getShard(key) {
  return key % totalShards;
}

Architecture:
Shard 1 → Node A
Shard 2 → Node B

💡 Why:

Single DB cannot scale infinitely