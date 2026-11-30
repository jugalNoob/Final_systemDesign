📌 server.js
const express = require("express");
const Redis = require("ioredis");
const { initProducer, sendEvent } = require("./producer");

const app = express();
app.use(express.json());

const redis = new Redis("redis:6379");

/**
 * Send event
 */
app.post("/click", async (req, res) => {
  const { productId, userId } = req.body;

  await sendEvent({
    productId,
    userId,
    timestamp: Date.now()
  });

  res.json({ message: "event sent" });
});

/**
 * Get analytics
 */
app.get("/analytics/:id", async (req, res) => {
  const value = await redis.get(
    `product:${req.params.id}:clicks`
  );

  res.json({ clicks: Number(value || 0) });
});

async function start() {
  await initProducer();

  app.listen(3000, () => {
    console.log("API running on 3000");
  });
}

start();