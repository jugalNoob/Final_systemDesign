🧠 2️⃣ Kafka Broker Failure
❓ Scenario:

“What happens if a Kafka broker goes down?”

🔥 Answer:

👉 If replication exists:

Leader fails
New leader elected from ISR
System continues ✅

👉 If NO replication:

Data lost ❌
Partition unavailable
🎯 Interview Answer:

“Kafka handles broker failure using replication. If a leader fails, a new leader is elected from ISR replicas, ensuring availability and minimal data loss.”