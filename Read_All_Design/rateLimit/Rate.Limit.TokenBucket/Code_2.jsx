const capacity = 5;
const refillRate = 3; // tokens per sec

async function allowRequest(userId) {
  const key = `bucket:${userId}`;

  let data = await redis.get(key);

  if (!data) {
    await redis.set(key, JSON.stringify({
      tokens: capacity - 1,
      lastRefill: Date.now()
    }));
    return true;
  }

  let { tokens, lastRefill } = JSON.parse(data);

  // refill logic
  const now = Date.now();
  const elapsed = (now - lastRefill) / 1000;

  tokens = Math.min(capacity, tokens + elapsed * refillRate);

  if (tokens < 1) {
    return false; // ❌ reject
  }

  tokens -= 1;

  await redis.set(key, JSON.stringify({
    tokens,
    lastRefill: now
  }));

  return true; // ✅ allow
}
