This is 🔥 one of the most important skills — same design, two different storytelling levels.

I’ll give you exact scripts you can literally speak in interviews.

🎯 1️⃣ 5 MIN INTERVIEW ANSWER (CRISP + HIGH IMPACT)

👉 Goal: Show clarity + structure, not depth

🗣️ Start Like This (30 sec)

👉
“I designed a system to handle 100k requests per second by separating read and write paths and using scalable components like Redis, MongoDB, and Kafka.”

⚡ Architecture (1.5 min)

👉
“For reads, I use a multi-layer caching strategy: L1 in-memory cache and L2 Redis cache. I also use ETag to reduce unnecessary responses and in-flight request deduplication to prevent cache stampede.”

👉
“For writes, I use MongoDB transactions along with the outbox pattern to ensure reliable event publishing. Events are streamed to Kafka using change streams.”

⚡ Scalability (1 min)

👉
“Redis is deployed in cluster mode, MongoDB is sharded, and Kafka uses multiple partitions. Node.js services are stateless and horizontally scalable.”

⚡ Reliability (1 min)

👉
“I use circuit breakers to protect MongoDB, idempotency for POST requests, and retry mechanisms in Kafka consumers.”

🧠 Close Strong (30 sec)

👉
“This design ensures low latency for reads, high throughput for writes, and strong consistency using the outbox pattern.”

🧩 5 MIN SUMMARY STRUCTURE
1. Problem
2. Read path (cache)
3. Write path (outbox + Kafka)
4. Scaling
5. Reliability


✔ Clean
✔ Structured
✔ Interviewer happy

🚀 2️⃣ 15 MIN INTERVIEW ANSWER (DEEP + FAANG LEVEL)

👉 Goal: Show thinking + trade-offs + depth

🧠 Step 1: Clarify Requirements (1 min)

👉
“Is this read-heavy? What consistency is required? Expected traffic patterns?”

⚡ Step 2: High-Level Design (3–4 min)

👉 Draw and explain:

Client → LB → Node → Redis → Mongo → Kafka


👉
“I separate read and write paths to optimize independently.”

🔥 Step 3: Deep Dive — GET (4–5 min)

👉
“For reads, I use cache-aside strategy.”

Explain:

L1 cache (fast, per instance)
Redis cache (shared)
ETag (304 response)
In-flight dedup (🔥 important)

👉
“This avoids cache stampede and reduces DB load significantly.”

🔥 Step 4: Deep Dive — POST (4–5 min)

👉
“For writes, I use MongoDB transactions with an outbox collection.”

Explain:

Dual write problem
Outbox solution
Change streams → Kafka

👉
“This guarantees consistency between DB and event system.”

⚡ Step 5: Scaling (2 min)

👉

Redis cluster
MongoDB sharding (hashed key)
Kafka partitions (parallelism)
Node horizontal scaling
⚡ Step 6: Edge Cases (🔥 Differentiator)

👉
“What if Redis fails?”
→ fallback to DB + circuit breaker

👉
“What if Kafka fails?”
→ retry + DLQ

👉
“What about hot keys?”
→ L1 cache + key sharding

🧠 Step 7: Trade-offs (VERY IMPORTANT)

👉

Eventual consistency (Kafka)
Memory vs latency (L1 cache)
Complexity vs scalability
🧩 15 MIN STRUCTURE
1. Requirements
2. HLD
3. GET deep dive
4. POST deep dive
5. Scaling
6. Edge cases
7. Trade-offs

🔥 3️⃣ KEY DIFFERENCE (MEMORIZE THIS)


| 5 min         | 15 min         |
| ------------- | -------------- |
| Overview      | Deep dive      |
| No internals  | LLD + patterns |
| No edge cases | Edge cases     |
| No trade-offs | Trade-offs     |
| Fast          | Analytical     |



🎯 4️⃣ PRO TIP (GAME CHANGER)

👉 In interview:

Start with 5-min version, then ask:

“Do you want me to go deeper into caching or write path?”

✔ Shows senior thinking
✔ Lets interviewer guide

🏁 FINAL ONE-LINER

👉
“5 minutes is about clarity, 15 minutes is about depth. I first explain architecture, then progressively dive into caching, consistency, scaling, and trade-offs.”

If you want next level 🔥