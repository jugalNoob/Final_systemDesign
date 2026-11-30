Good question. Since you’re already using Redis + backend systems, I’ll show you two levels:

✅ Production way (Redis HyperLogLog) → what companies actually use
🧠 From-scratch implementation (for deep understanding)
🚀 1. PRODUCTION CODE (Redis HyperLogLog)

Redis already implements HyperLogLog efficiently—this is what you should use in real systems.

📦 Install
npm install ioredis
⚡ Basic Usage (Node.js)
const Redis = require("ioredis");
const redis = new Redis();

// Add users
async function addUsers() {
  await redis.pfadd("daily_users", "user1");
  await redis.pfadd("daily_users", "user2");
  await redis.pfadd("daily_users", "user3");
}

// Count unique users
async function countUsers() {
  const count = await redis.pfcount("daily_users");
  console.log("Unique users:", count);
}

(async () => {
  await addUsers();
  await countUsers();
})();
🔥 Real Backend Example (Daily Active Users)
async function trackUser(userId) {
  await redis.pfadd("DAU:2026-05-03", userId);
}

async function getDAU() {
  return await redis.pfcount("DAU:2026-05-03");
}
🌍 Merge Across Servers (Distributed)
await redis.pfmerge("global_users", "region1_users", "region2_users");

const total = await redis.pfcount("global_users");
console.log("Global unique users:", total);

👉 This is why HyperLogLog is powerful in distributed systems.

🧠 2. SIMPLE IMPLEMENTATION (FOR UNDERSTANDING)

This is NOT production-ready—but helps you understand internals.

📦 Basic HyperLogLog (Simplified)
const crypto = require("crypto");

class SimpleHLL {
  constructor(size = 16) {
    this.size = size; // number of registers
    this.registers = new Array(size).fill(0);
  }

  // hash function
  hash(value) {
    const hash = crypto.createHash("md5").update(value).digest("hex");
    return parseInt(hash.slice(0, 8), 16); // take part of hash
  }

  // count leading zeros
  leadingZeros(num) {
    let count = 0;
    while ((num & (1 << (31 - count))) === 0 && count < 32) {
      count++;
    }
    return count + 1;
  }

  add(value) {
    const hash = this.hash(value);

    const index = hash % this.size; // choose register
    const w = hash >> 4; // remaining bits

    const zeros = this.leadingZeros(w);

    this.registers[index] = Math.max(
      this.registers[index],
      zeros
    );
  }

  count() {
    const m = this.size;

    let sum = 0;
    for (let val of this.registers) {
      sum += Math.pow(2, -val);
    }

    const estimate = (0.7213 / (1 + 1.079 / m)) * m * m / sum;

    return Math.floor(estimate);
  }
}
🔥 Usage
const hll = new SimpleHLL(32);

hll.add("user1");
hll.add("user2");
hll.add("user3");
hll.add("user1"); // duplicate

console.log("Estimated unique:", hll.count());
⚠️ Important Notes
This custom version:
❌ Not super accurate
❌ No bias correction
❌ No merge optimization
Redis version:
✅ Highly optimized
✅ ~1% error
✅ 12KB fixed memory
✅ Supports merging
💥 3. REAL SYSTEM DESIGN INTEGRATION

Since you built Kafka + Redis:

Use HyperLogLog like this:
API → Kafka → Consumer → Redis HLL
Example (Consumer Side)
async function processEvent(event) {
  const { userId } = event;

  await redis.pfadd("DAU:today", userId);
}
🧠 Final Insight

HyperLogLog is not about coding complexity—it’s about thinking like a system designer:

“Can I trade 1% accuracy for 1000x memory savings?”

That’s what experts do.

🔥 If you want next level

I can show:

👉 
HyperLogLog vs Bloom Filter (deep comparison)
👉 
Build real analytics system (Kafka + Redis + HLL)
👉 
Optimize for multi-region counting