
🚀 Final Clean Production Code


let producer;

async function initProducer() {
  producer = kafka.producer({
    retries: 5,
    idempotent: true,
    acks: "all",
    maxInFlightRequests: 1
  });

  await producer.connect();
  console.log("Producer connected");
}

async function sendMessage(topic, messageObj) {
  if (!producer) {
    throw new Error("Producer not initialized");
  }

  await producer.send({
    topic,
    messages: [
      {
        key: messageObj.email,
        value: JSON.stringify(messageObj),
      },
    ],
  });
}

async function disconnectProducer() {
  if (producer) {
    await producer.disconnect();
    console.log("Producer disconnected");
  }
}

process.on("SIGINT", async () => {
  await disconnectProducer();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectProducer();
  process.exit(0);
});

🧠 What You Say in Interview

👉
“I configured the Kafka producer with retries, idempotence, and acks=all to ensure reliable delivery. I also implemented graceful shutdown using SIGINT and SIGTERM to avoid message loss during service termination.”

🔥 Bonus (Impress Interviewer)

Add this:

👉
“I also ensured maxInFlightRequests=1 to maintain ordering guarantees during retries.”





const producer = kafka.producer({
  allowAutoTopicCreation: false, // Important for production
  transactionTimeout: 60000,
  compression: CompressionTypes.ZSTD,
  retry: {
    initialRetryTime: 300,
    maxRetryTime: 30000,
    retries: 10
  },
  // For high throughput:
  batchSize: 16384, // 16KB
  lingerMs: 20      // Wait up to 20ms for batching
});
