⚙️ 3. Distributed Cache (Redis Pattern)
📌 Used in:
Instagram feed caching
session storage
✅ Node.js Pattern
const cache = new Map();

async function getUser(userId) {
  if (cache.has(userId)) {
    return cache.get(userId); // cache hit
  }

  const user = await db.findUser(userId);

  cache.set(userId, user);

  return user;
}

🔥 Production upgrade pattern:
TTL cache
fallback DB
cache-aside pattern