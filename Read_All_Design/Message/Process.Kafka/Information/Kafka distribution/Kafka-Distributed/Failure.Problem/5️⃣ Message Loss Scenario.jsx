🧠 5️⃣ Message Loss Scenario
❓ Scenario:

“When can Kafka lose messages?”

🔥 Cases:
acks=0 (producer doesn’t wait)
No replication
Leader crashes before replication
✅ Solution:
Use:
acks=all
replication.factor > 1

🎯 Interview Answer:

“To prevent data loss, I use replication and configure producers with acks=all to ensure messages are safely written.”