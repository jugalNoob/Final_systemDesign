Yes — behind every “million likes” system there is caching, but not just simple cache. It’s a smart layered system using Redis + batching + async processing.

Let’s break it clearly 👇

🧠 🔥 Core Idea

👉 You do NOT write every like directly to database
👉 You first handle it in cache (Redis)

Why?

DB is slow ❌
Redis is fast ⚡ (in-memory)
🚀 Step-by-Step: How a “Like” is handled
🟢 Step 1: User clicks LIKE
User → API Server

⚡ Step 2: Update in Cache (Redis)

Instead of DB:

INCR post:likes:101


👉 This increases like count instantly

🧠 Also store who liked
SADD post:likes:users:101 user123


👉 Prevent duplicate likes

🔥 Why Redis here?
Handles millions of requests per second
Very low latency (~1ms)
⚡ Step 3: Return Response FAST

👉 API immediately returns:

“Like successful”

User feels instant response ⚡

🔄 Step 4: Background Processing (Important)

Now we update DB later, not immediately.

Redis → Queue → Worker → Database

Example:

Every 5 seconds:

Worker reads:

post:likes:101 = 1,000,000

Updates DB once

👉 This is called:

🧠 “Write Aggregation”

Instead of:

❌ 1M DB writes
✅ 1 DB write (aggregated)

📦 Step 5: Handling Millions of Likes
Without Cache ❌
1M likes → 1M DB writes → crash

With Cache ✅
1M likes → Redis (fast)
          → 1 DB write (batched)

🧨 Step 6: Extra Optimizations (Real systems)
✅ 1. Rate Limiting

Prevent spam likes

✅ 2. Idempotency

Ensure user can like only once

✅ 3. Sharding

If one post is too hot:

post:likes:101:1
post:likes:101:2


Split load across servers

✅ 4. Expiry / Sync
Sync Redis → DB periodically
Clear cache if needed
📈 Step 7: Read Path (Viewing Likes)

When user opens post:

Client → API → Redis


👉 Gets like count instantly

If cache miss:

→ DB → update Redis → return

🎯 Final Architecture
User
 ↓
API Server
 ↓
Redis (INCR / SET / SET)
 ↓
Queue (optional)
 ↓
Worker
 ↓
Database

🔥 Interview Killer Lines

Say this:

👉 “We use Redis counters to handle high write throughput.”

👉 “We batch writes to reduce database pressure.”

👉 “We separate write path (async) and read path (fast cache).”

⚡ Simple One-Line Answer

👉 “Instagram handles millions of likes using Redis counters for fast writes and asynchronously syncs data to the database to avoid overload.”

🚀 Final Understanding

👉 Cache is NOT just for reading
👉 It is also used for high-speed writing