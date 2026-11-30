🧠 6️⃣ Exactly-Once vs At-Least-Once (Bonus 🔥)
At-Least-Once
Message may be duplicated
At-Most-Once
Message may be lost
Exactly-Once
No duplicate, no loss (hard)

👉 Kafka supports exactly-once with:

Idempotent producer
Transactions
🧠 Full Flow (Everything Together)
Producer
   ↓
Partition Leader
   ↓
Followers (ISR replication)
   ↓
Stored with offsets
   ↓
Consumer reads offset
   ↓
Commits offset

🎯 FINAL INTERVIEW ANSWER (STRONG 🔥)

If interviewer asks:

👉 “Explain Kafka internals”

Say:

“Kafka organizes data into partitions, each with a leader and followers. Messages are stored with sequential offsets, which consumers use to track progress. Replication is handled through ISR (in-sync replicas), ensuring fault tolerance. In case of leader failure, a new leader is elected from ISR members to maintain consistency.”

💥 This answer = top candidate level