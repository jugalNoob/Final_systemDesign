📌 server.js (API Layer)
const express = require("express");
const { initProducer, sendEvent } = require("./producer");
const { initConsumer } = require("./consumer");
const Redis = require("ioredis");

const redis = new Redis();

const app = express();
app.use(express.json());

/**
 * 1. Send click event
 */
app.post("/click", async (req, res) => {
  const { productId, userId } = req.body;

  await sendEvent({
    productId,
    userId,
    timestamp: Date.now()
  });

  res.json({ message: "Event sent to Kafka" });
});

/**
 * 2. Get live analytics
 */
app.get("/analytics/:productId", async (req, res) => {
  const key = `product:${req.params.productId}:clicks`;

  const count = await redis.get(key);

  res.json({
    productId: req.params.productId,
    clicks: Number(count || 0)
  });
});

/**
 * Start system
 */
async function start() {
  await initProducer();
  await initConsumer();

  app.listen(3000, () => {
    console.log("🚀 Server running on port 3000");
  });
}

start();