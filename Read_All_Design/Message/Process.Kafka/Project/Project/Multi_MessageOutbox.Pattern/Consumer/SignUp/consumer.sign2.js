import kafka from "../../client/client";
import { retryConnect } from "../retry/retu_consumer";
import { initDLQProducer, sendToDLQ } from "../DLQ/dlqProducer";

let consumer;

async function initConsumer() {
  consumer = kafka.consumer({ groupId: "signup-group" });

  await consumer.connect();
  console.log("✅ Consumer connected");

  await consumer.subscribe({
    topic: "signUp_user",
    fromBeginning: false,
  });

  await initDLQProducer();

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const key = message.key?.toString();
      const value = message.value?.toString();

      try {
        if (!value) throw new Error("Empty message");

        const data = JSON.parse(value);

        if (!data.email) {
          throw new Error("Email missing");
        }

        console.log("📥 Received:", data);

      } catch (err) {
        console.error("❌ Processing failed:", err.message);

        await sendToDLQ(topic, key, value, err);
      }
    },
  });
}

retryConnect(initConsumer);

// graceful shutdown
process.on("SIGINT", async () => {
  if (consumer) {
    await consumer.disconnect();
    console.log("🛑 Consumer disconnected");
  }
  process.exit(0);
});
