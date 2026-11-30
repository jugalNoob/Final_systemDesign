🐢 STEP 3 — Slow Consumer (Lag Generator)

This creates consumer lag intentionally

const consumer = kafka.consumer({ groupId: "order-group" });

await consumer.connect();
await consumer.subscribe({ topic: "orders-topic" });

await consumer.run({
  eachMessage: async ({ message }) => {
    const data = JSON.parse(message.value.toString());

    console.log("Processing slowly:", data);

    // ❌ slow processing = lag
    await new Promise(res => setTimeout(res, 2000));
  }
});