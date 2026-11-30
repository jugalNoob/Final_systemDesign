Great — now let’s build a production-style Leaky Bucket using Node.js + Redis (queue-based rate limiter) 🔥

This is exactly what big systems use when they want smooth processing instead of burst.

🧱 Architecture (what we’ll implement)
User → Node API → Redis Queue → Worker → Server/DB

API → pushes requests into queue
Redis → stores queue (FIFO)
Worker → processes at fixed rate (leak)
⚙️ 1. Redis Setup (Queue per user or global)

We’ll use:

LPUSH → add request
RPOP  → process request (FIFO)
LLEN  → check capacity

🚀 2. Node.js API (Producer)

👉 Adds request to queue (bucket)

import express from "express";
import redis from "./redisClient.js";

const app = express();

const MAX_QUEUE_SIZE = 5;

app.get("/api", async (req, res) => {
  const userId = req.query.user || "global";
  const key = `leaky:${userId}`;

  // check queue size
  const size = await redis.lLen(key);

  if (size >= MAX_QUEUE_SIZE) {
    return res.status(429).json({
      message: "Too Many Requests (Bucket Full)"
    });
  }

  // push request into queue
  await redis.lPush(key, JSON.stringify({
    userId,
    time: Date.now()
  }));

  return res.json({
    message: "Request queued"
  });
});

app.listen(3000, () => {
  console.log("API running on port 3000");
});

🔄 3. Worker (Leaky Bucket Processor)

👉 This is the leak (fixed rate processing)

import redis from "./redisClient.js";

const PROCESS_RATE = 3; // requests per second

async function processQueue() {
  const key = "leaky:global";

  setInterval(async () => {
    for (let i = 0; i < PROCESS_RATE; i++) {

      const data = await redis.rPop(key);

      if (!data) break;

      const job = JSON.parse(data);

      console.log("Processing:", job);

      // simulate server work
      await fakeDBCall(job);
    }
  }, 1000);
}

async function fakeDBCall(job) {
  return new Promise(resolve => setTimeout(resolve, 100));
}

processQueue();

🧠 4. Redis Client
import { createClient } from "redis";

const client = createClient();

client.on("error", (err) => console.log("Redis Error", err));

await client.connect();

export default client;

🔥 Flow (End-to-End)
1. User hits API
2. API checks queue size
3. If space → push to Redis
4. Worker pulls requests at fixed rate
5. Server processes smoothly

⚡ Why this is powerful
✅ Smooth traffic (no spikes to DB)
✅ Backpressure handling
✅ Prevents overload
✅ Works great with async jobs
⚠️ Production Improvements (VERY IMPORTANT)
🔥 1. Use Multiple Workers (Scaling)
Worker 1 → Redis
Worker 2 → Redis
Worker 3 → Redis

🔥 2. Use Redis Streams (Better than List)

Instead of:

LPUSH / RPOP


Use:

XADD / XREADGROUP


👉 Gives:

retry
consumer groups
durability
🔥 3. Add Retry + DLQ
if (fail) → retry
if (retry > 3) → Dead Letter Queue

🔥 4. Per-user Rate Limiting
leaky:user:123
leaky:user:456

🔥 5. Priority Queue (Advanced)

Use:

ZSET (score = priority)

🆚 When to use this vs Token Bucket


| Use Case               | Best Choice    |
| ---------------------- | -------------- |
| Public API             | Token Bucket   |
| Background jobs        | Leaky Bucket ✅ |
| Payment processing     | Leaky Bucket ✅ |
| Kafka consumer control | Leaky Bucket ✅ |



💡 Interview One-liner

“I implemented Leaky Bucket using Redis queue (LPUSH/RPOP) and a worker that processes requests at a fixed rate, ensuring smooth traffic and preventing backend overload.”

🚀 Want next level?