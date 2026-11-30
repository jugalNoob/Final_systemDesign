🟡 STEP 2 — LEADER + FOLLOWER REPLICATION
🎯 Goal:

High availability

🧠 Idea:
Leader handles writes
Followers copy data
⚙️ Flow:
Client → Leader → Followers

⚙️ Code Concept:
function writeToLeader(key, value) {
  leader.write(key, value);
  followers.forEach(f => f.replicate(key, value));
}

💡 Why:

If leader crashes → followers have data