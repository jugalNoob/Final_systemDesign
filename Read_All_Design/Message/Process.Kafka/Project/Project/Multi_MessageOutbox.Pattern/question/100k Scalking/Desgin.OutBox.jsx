Great — now you’re pushing this to real FAANG-level architecture 👏
Let’s upgrade your diagram by adding:

✅ Kafka brokers
✅ MongoDB sharding (2 shards)
✅ MongoDB replication (replica sets)
🏗️ Updated FAANG System Design (with Brokers + Sharding)
                   ┌──────────────────────┐
                   │      API Layer       │
                   │ (Node.js / Express) │
                   └─────────┬────────────┘
                             ↓
        ┌────────────────────────────────────────────┐
        │        MongoDB Cluster (Sharded)           │
        │                                            │
        │   Shard Key: userId/email                  │
        │                                            │
        │   ┌───────────────┐     ┌───────────────┐  │
        │   │   Shard 1     │     │   Shard 2     │  │
        │   │ (Replica Set) │     │ (Replica Set) │  │
        │   │               │     │               │  │
        │   │ Primary       │     │ Primary       │  │
        │   │ Secondary     │     │ Secondary     │  │
        │   │ Secondary     │     │ Secondary     │  │
        │   └───────────────┘     └───────────────┘  │
        │                                            │
        │   Collections:                             │
        │   - users                                  │
        │   - outbox_events                          │
        └───────────────┬────────────────────────────┘
                        ↓
               ┌──────────────────────┐
               │   Outbox Worker      │
               │ (Kafka Producer)     │
               └─────────┬────────────┘
                         ↓
     ┌──────────────────────────────────────────────┐
     │              Kafka Cluster                   │
     │                                              │
     │   ┌────────────┐ ┌────────────┐ ┌────────────┐│
     │   │  Broker 1  │ │  Broker 2  │ │  Broker 3  ││
     │   └─────┬──────┘ └─────┬──────┘ └─────┬──────┘│
     │         │              │              │        │
     │   Topic: signUp_user (100 Partitions)         │
     │   Replication Factor: 3                       │
     │                                              │
     │   Partition Example:                         │
     │   P0 → B1 (Leader), B2, B3                   │
     │   P1 → B2 (Leader), B3, B1                   │
     │   ...                                        │
     └───────────────┬──────────────────────────────┘
                     ↓
        ┌──────────────────────────────────────┐
        │      Consumer Group (signup-group)   │
        │   Auto-scaled (50–100 consumers)     │
        │                                      │
        │   C1 → P0–P10                        │
        │   C2 → P11–P20                       │
        │   ...                                │
        └───────────────┬──────────────────────┘
                        ↓
        ┌──────────────────────────────┐
        │   Business Logic Layer       │
        │  (Validation + Processing)   │
        └───────────────┬──────────────┘
                        ↓
        ┌──────────────────────────────┐
        │ Retry Topics (Delay Queues)  │
        │ retry-10s → retry-1m → 5m    │
        └───────────────┬──────────────┘
                        ↓
        ┌──────────────────────────────┐
        │ Dead Letter Queue (DLQ)      │
        │ signUp_user_DLQ              │
        └──────────────────────────────┘

🧠 Key Additions Explained
✅ 1. MongoDB Sharding (2 shards)
Why?
handle 10M+ users
distribute data
How it works:
shard key = userId or email


👉 Result:

Shard 1 → users A–M
Shard 2 → users N–Z

✅ 2. MongoDB Replication

Each shard = Replica Set

Primary → writes
Secondary → backup + reads


👉 Benefits:

fault tolerance
high availability
✅ 3. Kafka Brokers (3 brokers)
Broker 1
Broker 2
Broker 3

With replication factor = 3:
Partition P0:
  Leader → Broker 1
  Followers → Broker 2, 3

If broker fails:

👉 another broker becomes leader
👉 system continues ✅

🧠 Data Flow (Final)
API → MongoDB (Sharded + Replicated)
   → Outbox
   → Kafka Producer
   → Kafka Cluster (Multi-broker)
   → Consumers (Parallel)
   → Retry Topics
   → DLQ

🚀 Why this is FAANG-level

✔ Horizontal scaling (Kafka + MongoDB)
✔ Fault tolerance (replication everywhere)
✔ High throughput (100+ partitions)
✔ Reliable delivery (outbox pattern)
✔ Failure handling (retry + DLQ)

💡 Interview one-line answer

The system uses a sharded MongoDB cluster with replica sets for scalability and durability, and a multi-broker Kafka cluster with partition replication to ensure high throughput and fault tolerance.