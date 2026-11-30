🔥 STEP 7 — TRANSACTIONS + CONSISTENCY
🎯 Goal:

Strong correctness

🧠 Idea:

Ensure:

T1 happens before T2 → correct order

⚙️ Write Flow:
1. Assign timestamp
2. Wait (commit wait)
3. Replicate
4. Confirm commit

💡 Why:

Avoid inconsistent data

🧱 FINAL SYSTEM ARCHITECTURE
CLIENT
  │
  ▼
REGION ROUTER
  │
  ▼
SHARD ROUTER
  │
  ▼
LEADER NODE
  │
  ├── Followers (Replication)
  │
  ├── Timestamp Assignment
  │
  └── Transaction Manager