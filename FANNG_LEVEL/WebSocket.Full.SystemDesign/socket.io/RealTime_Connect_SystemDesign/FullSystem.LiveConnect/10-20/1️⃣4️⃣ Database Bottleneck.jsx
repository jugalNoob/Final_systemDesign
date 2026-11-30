1️⃣4️⃣ Database Bottleneck
Problem

Every message saved instantly.

1M writes/sec

DB crashes.

Solution
Kafka Queue
Socket Server
    ↓
Kafka
    ↓
Consumers
    ↓
MongoDB/Postgres

Async write.

1️⃣5️⃣ Why K