🔵 Level 3 — Advanced FAANG (Distributed Systems Core)
7. Design a Distributed Logging System (Kafka-like)

What they test:

partitioning
log replication
ordering guarantees

👉 deep dependency:

Apache Kafka
8. Design a Distributed Cache (Redis-like at scale)

What they test:

eviction policies
cluster sharding
cache invalidation problem
9. Design a Search Engine (Google-like)

What they test:

indexing pipeline
inverted index
ranking algorithms
distributed storage
🔴 Level 4 — FAANG Staff / Principal Level
10. Design a Global Payment System (Stripe-like)

What they test:

strong consistency
idempotency
distributed transactions
fraud detection pipeline
11. Design a Multi-Region Database

What they test:

replication strategies
CAP theorem decisions
conflict resolution

👉 involves:

vector clocks
quorum systems
leader election
12. Design YouTube / Netflix streaming system

What they test:

CDN architecture
video chunking
adaptive bitrate streaming
💣 Level 5 — Hardest (Staff+ / System Architect)
13. Design a Real-Time Analytics System (like Uber dashboard)

What they test:

stream processing
Kafka + Flink-like pipelines
windowing functions
14. Design a Global Notification System (1B users)

What they test:

fanout strategies
retry storms
DLQ (dead letter queue)
multi-channel delivery (SMS/email/push)
15. Design a Distributed Lock Service

What they test:

consistency vs availability
ZooKeeper / etcd concepts

👉 depends on:

ZooKeeper
etcd
🧠 What FAANG interviewers REALLY check

They don’t want “perfect design”.

They test:

⚡ 1. Scaling thinking

“How does it handle 1M → 100M users?”

⚡ 2. Failure handling

“What if DB / region / Kafka fails?”

⚡ 3. Trade-offs
consistency vs availability
latency vs correctness
⚡ 4. Data modeling
partition keys
indexing strategy