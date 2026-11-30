
import kafka from "../../client/client";
let dlqProducer;

 export async function initDLQProducer() {
  if (dlqProducer) return;

  dlqProducer = kafka.producer();
  await dlqProducer.connect();

  console.log("✅ DLQ Producer connected");
}

export async function sendToDLQ(topic, key, value, error) {
  if (!dlqProducer) throw new Error("DLQ producer not initialized");

  await dlqProducer.send({
    topic: `${topic}_DLQ`,
    messages: [
      {
        key,
        value: JSON.stringify({
          originalMessage: value,
          error: error.message,
          failedAt: new Date().toISOString(),
        }),
      },
    ],
  });

  console.log(`📦 Sent to ${topic}_DLQ`);
}

// module.exports = {
//   initDLQProducer,
//   sendToDLQ,
// };





⚡ DLQ Consumer (optional)
// dlq.consumer.js
await consumer.subscribe({ topic: "signup_dlq" });

await consumer.run({
  eachMessage: async ({ message }) => {
    const data = JSON.parse(message.value.toString());

    console.log("🚨 DLQ EVENT:", data);

    // store in DB / alert / manual fix
  },
});