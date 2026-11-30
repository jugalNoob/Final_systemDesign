const kafka = require("../client/client");

async function initConsumer() {
  const consumer = kafka.consumer({ groupId: "processed-group" });
  await consumer.connect();
  await consumer.subscribe({ topic: "signUp_user_processed", fromBeginning: true });

  console.log("📌 Consumer connected to processed topic");

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const value = message.value.toString();
      const data = JSON.parse(value);
      console.log(`✅ Processed message received:`, data);
    },
  });
}

initConsumer().catch(console.error);


