📌 consumer.js (Process events)
const kafka = require("./Run Kafka (Docker)");
const Redis = require("ioredis");

const redis = new Redis();
const consumer = kafka.consumer({ groupId: "analytics-group" });

async function initConsumer() {
  await consumer.connect();
  await consumer.subscribe({
    topic: "click-events",
    fromBeginning: false
  });

  console.log("✅ Consumer connected");

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

      const key = `product:${data.productId}:clicks`;

      // 🔥 Increment click count in Redis
      await redis.incr(key);

      console.log("📊 Updated:", key);
    }
  });
}

module.exports = { initConsumer };