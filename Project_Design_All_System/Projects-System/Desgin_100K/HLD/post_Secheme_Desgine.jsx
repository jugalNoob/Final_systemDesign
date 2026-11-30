Great—this is exactly where most candidates lose points in interviews. Let’s design a production-grade MongoDB schema for Outbox Pattern (optimized for 100k req/sec) 🚀

🧠 1️⃣ Design Goals (What we MUST solve)
✅ Avoid dual write problem
✅ Support high write throughput (100k/sec)
✅ Enable fast event streaming (Change Streams)
✅ Prevent duplicate events
✅ Allow retry + failure tracking
✅ Keep collections lean & scalable
🧱 2️⃣ Collections Overview

We’ll use 2 main collections:

1. users          → main business data
2. outbox_events  → event storage for Kafka

👤 3️⃣ Users Collection (Optimized)
{
  _id: ObjectId,
  userId: "uuid",              // shard key candidate
  email: "abc@gmail.com",
  password: "hashed",
  createdAt: ISODate,
  updatedAt: ISODate
}

🔑 Indexes
{ userId: 1 }        // shard key
{ email: 1, unique: true }


👉 Keep it clean (no event logic here)

📦 4️⃣ Outbox Collection (🔥 MOST IMPORTANT)
{
  _id: ObjectId,

  eventId: "uuid",              // unique event id (idempotency)
  aggregateId: "userId",        // partition key (VERY IMPORTANT)
  aggregateType: "USER",        // helps routing

  eventType: "USER_CREATED",    // business event

  payload: {
    userId: "uuid",
    email: "abc@gmail.com"
  },

  status: "PENDING",            // PENDING | SENT | FAILED

  retryCount: 0,
  maxRetries: 5,

  createdAt: ISODate,
  processedAt: null,

  partitionKey: "userId_hash",  // for Kafka partitioning
}

⚡ 5️⃣ Critical Design Decisions
🔹 1. aggregateId = Kafka Key

👉 Why:

Ensures ordering per user
Prevents race conditions
🔹 2. eventId (Idempotency)

👉 Used by:

Kafka producer
Consumers

✔ Prevent duplicate processing

🔹 3. status Field

| Status  | Meaning                |
| ------- | ---------------------- |
| PENDING | Not sent to Kafka      |
| SENT    | Successfully published |
| FAILED  | Retry needed           |


🔹 4. Retry Handling Fields
retryCount
maxRetries


👉 Prevent infinite loops

🔹 5. partitionKey

👉 Precompute hash:

partitionKey = hash(userId) % numPartitions


✔ Avoid hot partitions

⚡ 6️⃣ Indexing Strategy (SUPER IMPORTANT)
🔥 Must-have indexes:
{ eventId: 1 }                  // unique
{ aggregateId: 1 }              // partitioning
{ status: 1, createdAt: 1 }     // fast processing

🔥 TTL Index (Auto Cleanup)
{ createdAt: 1 }, expireAfterSeconds: 86400   // 1 day


👉 Prevent outbox from growing infinitely

⚡ 7️⃣ Write Flow (Transaction Safe)
🧩 MongoDB Transaction
START TRANSACTION

1. Insert into users
2. Insert into outbox_events

COMMIT

Example:
session.startTransaction()

await users.insertOne(user, { session })

await outbox.insertOne({
  eventId: uuid(),
  aggregateId: user.userId,
  eventType: "USER_CREATED",
  payload: user,
  status: "PENDING",
  createdAt: new Date()
}, { session })

await session.commitTransaction()

⚡ 8️⃣ Change Stream Listener (No Polling ❌)

Instead of:

Cron Job ❌


Use:

MongoDB Change Stream → Kafka Producer

Flow:
Insert Outbox Event
      │
      ▼
Change Stream Trigger
      │
      ▼
Send to Kafka
      │
      ▼
Update status = SENT

⚡ 9️⃣ Sharding Strategy (100k Scale)

👉 Shard Key:

aggregateId (userId)


OR better:

hashed(aggregateId)


✔ Even distribution
✔ High write throughput

⚠️ 10️⃣ Common Mistakes (Interview Trap)

❌ Putting outbox inside user document
❌ No idempotency (eventId missing)
❌ Polling instead of change streams
❌ No TTL → DB explosion
❌ Using sequential IDs → hot shard

🧩 11️⃣ Final Optimized Schema (Clean View)
Users
{
  userId,
  email,
  password,
  createdAt
}

Outbox
{
  eventId,
  aggregateId,
  eventType,
  payload,
  status,
  retryCount,
  createdAt
}

🚀 12️⃣ FAANG-Level One-Liner Answer

👉
“I design a separate outbox collection with eventId for idempotency and aggregateId as the shard + Kafka key. Events are inserted in the same MongoDB transaction as business data to avoid dual writes. I use change streams instead of polling to stream events to Kafka, and TTL indexes to auto-clean processed events.”

If you want next 🔥