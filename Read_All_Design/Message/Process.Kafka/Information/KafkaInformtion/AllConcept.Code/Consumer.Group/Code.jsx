const kafka = require("../client/client");

async function initConsumer() {
  const consumer = kafka.consumer({ groupId: "signup-group" });

  try {
    console.log("🔄 Connecting Kafka Consumer...");
    await consumer.connect();
    console.log("✅ Consumer connected successfully");

    await consumer.subscribe({ topic: "signUp_user", fromBeginning: true });
    console.log("📡 Subscribed to topic: 'signUp_user'");

    await consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        const offset = message.offset;
        const timestamp = message.timestamp;
        const key = message.key?.toString() || "null";
        const value = message.value?.toString();

        try {
          const data = JSON.parse(value);

          console.log(`\n📥 New Message Received`);
          console.log(`├─ 🧩 Topic: ${topic}`);
          console.log(`├─ 🧱 Partition: ${partition}`);
          console.log(`├─ 🔑 Key: ${key}`);
          console.log(`├─ ⏱️ Timestamp: ${timestamp}`);
          console.log(`├─ #️⃣ Offset: ${offset}`);
          console.log(`└─ 📦 Value:`, data);
        } catch (err) {
          console.error("❌ Failed to parse message value:", value);
          console.error("   ↪ Error:", err.message);
        }
      },
    });
  } catch (error) {
    console.error("❌ Error starting Kafka consumer:", error);
  }
}

initConsumer().catch(console.error);


:::::::::::::::: -------------------------------->>>


2️⃣ Consumer in a Consumer Group



const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'consumer-group-app',
  brokers: ['localhost:9092']
});

async function runConsumerGroup(groupId) {
  const consumer = kafka.consumer({ groupId }); // Belongs to a group

  await consumer.connect();
  await consumer.subscribe({ topic: 'signUp_user', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const value = message.value.toString();
      console.log(`[Group ${groupId}] Partition: ${partition}, Value: ${value}`);
    }
  });
}

// Start multiple consumers in same group
runConsumerGroup('signup-group');
runConsumerGroup('signup-group'); // 2nd consumer in same group




✅ Behavior:

Kafka divides partitions among the group consumers.

Example: Topic has 3 partitions, group has 2 consumers:

Consumer 1 → Partition 0,1

Consumer 2 → Partition 2

Each partition is read by only one consumer → prevents duplicate processing.

If a consumer fails, Kafka rebalances partitions automatically.