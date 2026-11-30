                   ┌──────────────────────┐
                   │      API Layer       │
                   │ (Node.js / Express) │
                   └─────────┬────────────┘
                             ↓
                   ┌──────────────────────┐
                   │   MongoDB (Primary)  │
                   │  + Outbox Pattern    │
                   └─────────┬────────────┘
                             ↓
                   ┌──────────────────────┐
                   │  Outbox Worker       │
                   │  (Kafka Producer)    │
                   └─────────┬────────────┘
                             ↓
              ┌────────────────────────────────┐
              │       Kafka Cluster            │
              │  Topic: signUp_user (100 P)   │
              │  Replication Factor: 3        │
              └─────────┬─────────────────────┘
                        ↓
        ┌──────────────────────────────────────┐
        │      Consumer Group (signup-group)   │
        │   (Auto-scaled: 50–100 consumers)    │
        └─────────┬────────────────────────────┘
                  ↓
        ┌──────────────────────────────┐
        │   Business Logic Layer       │
        │  (Validation + Processing)   │
        └─────────┬────────────────────┘
                  ↓
        ┌──────────────────────────────┐
        │  Retry Topics (Delay Queues) │
        │  retry-10s → retry-1m → 5m   │
        └─────────┬────────────────────┘
                  ↓
        ┌──────────────────────────────┐
        │ Dead Letter Queue (DLQ)      │
        │ signUp_user_DLQ              │
        └──────────────────────────────┘



        🧠 Flow Explanation (FAANG style)
1. Write Path (Reliable Ingestion)
API → MongoDB → Outbox → Kafka Producer

API writes to DB + outbox (atomic)
Outbox worker publishes to Kafka
prevents data loss ✅
2. Kafka Layer
Topic: signUp_user
Partitions: 100+
Replication: 3

👉 Enables:

horizontal scaling
fault tolerance
3. Partition Strategy
key: email


👉 Guarantees:

same user → same partition
ordering maintained
4. Consumer Layer
Consumer group: signup-group
scaled horizontally (auto-scale)

👉 Parallel processing:

Partition 0 → Consumer 1
Partition 1 → Consumer 2
...

5. Processing Logic
validation
transformation
DB/API calls
6. Retry + Delay System
Fail → retry-10s
     → retry-1m
     → retry-5m


👉 Uses:

processAt timestamp

7. DLQ (Final fallback)
Max retries exceeded → DLQ


👉 Used for:

debugging
manual reprocessing
🧠 Key Design Decisions


🚀 Scalability

| Metric          | Capability       |
| --------------- | ---------------- |
| Throughput      | 100K+ events/sec |
| Users           | 10M+             |
| Latency         | low              |
| Fault tolerance | high             |



🧠 Interview-Level Explanation

This system uses an outbox pattern for reliable event publishing, a Kafka cluster with high partition count for scalability, consumer groups for parallel processing, and a retry with delay queues and DLQ for fault tolerance.

🔥 What makes this FAANG-level

✔ Outbox pattern (no data loss)
✔ High partition scaling
✔ Retry + delay pipeline
✔ DLQ handling
✔ Horizontal scaling
✔ Idempotent producer