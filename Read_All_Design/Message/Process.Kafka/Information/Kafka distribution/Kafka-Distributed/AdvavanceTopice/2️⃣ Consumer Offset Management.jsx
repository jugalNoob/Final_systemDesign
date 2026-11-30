🧠 2️⃣ Consumer Offset Management

👉 Where offset is stored?

Kafka (default)
Earlier: ZooKeeper (old)
🔥 Flow:
Consumer reads message
↓
Processes it
↓
Commits offset

⚠️ If crash happens:
Consumer restarts
Reads from last committed offset
💥 Types:
Auto commit
Manual commit (better control)