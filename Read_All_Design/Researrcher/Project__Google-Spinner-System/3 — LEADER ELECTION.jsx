🔴 STEP 3 — LEADER ELECTION
🎯 Goal:

System continues after failure

🧠 Idea:

If leader dies → pick new leader

⚙️ Simple Election Logic:
function electLeader(nodes) {
  return nodes.sort((a, b) => b.id - a.id)[0]; // highest ID wins
}


👉 Real systems use:

Raft / Paxos
💡 Why:

Without leader election → system stops