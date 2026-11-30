🔥 1. SCALING STRATEGY (IMPORTANT)
🧱 Kafka Scaling

For 1M users:

Partitions: 3 → ❌ BAD
Partitions: 50–200 → ✅ GOOD


👉 Rule:

1 partition = ~10K–20K msg/sec capacity

🧠 Partition Strategy
key = email


👉 Ensures:

Same user → same partition
Order maintained
No duplicates in parallel processing
⚡ 2. REDIS LAYER (VERY IMPORTANT)
Used for:
✅ Idempotency
email → processed

✅ Cache
GET /user → Redis first

✅ Rate limiting
IP → request counter

Example:
const exists = await redis.get(email);

if (exists) return;
await redis.set(email, "done", "EX", 3600);

🔁 3. RETRY + DLQ SYSTEM
Flow:
Consumer Failure
   ↓
Retry (3 times)
   ↓
Still fails
   ↓
DLQ Topic

DLQ Replay System:
DLQ Worker → read messages → reprocess → main topic

🧱 4. OUTBOX SCHEDULER (CRITICAL)
Why needed?

Prevents:

DB success ✔
Kafka fail ❌

Worker Flow:
Mongo Outbox
   ↓
Fetch PENDING
   ↓
Send to Kafka
   ↓
Mark SENT

🚀 5. IDENTITY OF SYSTEM (INTERVIEW GOLD)

This system supports:

✔ 1M requests/min
✔ Fault tolerance
✔ Event durability
✔ Horizontal scaling
✔ Exactly-once behavior (via idempotency)



🧠 6. KEY DESIGN PATTERNS USED

| Pattern        | Where           |
| -------------- | --------------- |
| Outbox Pattern | MongoDB → Kafka |
| Pub/Sub        | Kafka           |
| Idempotency    | Redis           |
| Retry Pattern  | Consumer        |
| DLQ Pattern    | Kafka DLQ       |
| Cache Aside    | Redis           |
