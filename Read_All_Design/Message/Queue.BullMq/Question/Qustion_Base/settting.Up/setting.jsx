3️⃣ Setting up Redis connection
export const connection = new IORedis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null,
});


host and port: where Redis is running. Defaults to localhost:6379.

maxRetriesPerRequest: null: ensures it doesn’t fail automatically on retries.

Why Redis? BullMQ stores all jobs, their status, and retries in Redis. Redis is fast, in-memory, and reliable for queues.