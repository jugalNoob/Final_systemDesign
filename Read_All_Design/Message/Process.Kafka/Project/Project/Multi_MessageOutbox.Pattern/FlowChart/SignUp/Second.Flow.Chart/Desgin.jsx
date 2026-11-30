                   ┌──────────────────────┐
                   │      API Layer       │
                   │ (Node.js / Express) │
                   └─────────┬────────────┘
                             ↓
        ┌────────────────────────────────────────────┐
        │        MongoDB Cluster (Sharded)           │
        │                                            │
        │   ┌───────────────┐     ┌───────────────┐  │
        │   │   Shard 1     │     │   Shard 2     │  │
        │   │ (Replica Set) │     │ (Replica Set) │  │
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
     └───────────────┬──────────────────────────────┘
                     ↓
        ┌──────────────────────────────────────┐
        │      Consumer Group (signup-group)   │
        │   Auto-scaled consumers              │
        └───────────────┬──────────────────────┘
                        ↓
        ┌──────────────────────────────────────┐
        │        INBOX PATTERN (IMPORTANT)     │
        │                                      │
        │  Collection: inbox_events            │
        │                                      │
        │  eventId (UNIQUE INDEX)              │
        │                                      │
        │  Purpose:                           │
        │  → Prevent duplicate processing     │
        └───────────────┬──────────────────────┘
                        ↓
        ┌──────────────────────────────┐
        │   Business Logic Layer       │
        │  (Email, DB update, etc.)    │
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







        🧠 What Inbox REALLY does (very important)
🔵 Problem it solves:

Kafka is:

⚠️ “At-least-once delivery”

So messages can be:

duplicated
retried
reprocessed
replayed
🔵 Inbox guarantees:

“Process each event ONLY ONCE”

⚡ Flow inside consumer (correct logic)
Kafka message arrives
        ↓
Try insert into Inbox (eventId unique)
        ↓
✔ Success → process business logic
❌ Duplicate → skip safely

🧠 Why Inbox is critical (REAL production reason)

Without Inbox:

❌ Problems:
duplicate emails
duplicate user updates
duplicate payments
inconsistent system state

With Inbox:

✔ Guaranteed:
exactly-once business effect (logical)
safe retries
safe consumer scaling
🚀 UPDATED DATA FLOW (FINAL CLEAN VERSION)
API
 ↓
MongoDB (Sharded + Replica Set)
 ↓
Outbox Table
 ↓
Outbox Worker
 ↓
Kafka Cluster (Multi-broker)
 ↓
Consumer Group (scalable)
 ↓
INBOX (idempotency guard)
 ↓
Business Logic (email, update DB)
 ↓
Retry Topics (if failure)
 ↓
DLQ (if permanent failure)

🧠 ONE-LINE FAANG ANSWER

The system uses an Outbox pattern for reliable event publishing and an Inbox pattern on the consumer side to ensure idempotent processing of Kafka events in a distributed, at-least-once delivery environment.

💡 FINAL MENTAL MODEL (VERY IMPORTANT)



| Component | Role                      |
| --------- | ------------------------- |
| Outbox    | prevents event loss       |
| Kafka     | transports events         |
| Consumer  | processes events          |
| Inbox     | prevents duplicates       |
| DLQ       | handles permanent failure |




🚀 If you want next level

I can upgrade this into:

🔥 “Uber / Instagram scale architecture”
Redis caching layer
Kafka retry scheduler service
event versioning (schema registry)
distributed tracing (OpenTelemetry)
multi-region replication