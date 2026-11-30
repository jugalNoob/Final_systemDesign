


Partitioning isn’t something you “add later”—it’s baked into how your Kafka producer sends messages. If you don’t design it carefully, you’ll either lose ordering or overload one partition. Let’s build it properly, step by step, in a Node.js + Kafka (KafkaJS) setup.

🚀 1️⃣ What is Partitioning Strategy (simple)

Kafka topic = multiple partitions
👉 Your job = decide which message goes to which partition

You control this using a KEY

Same key → Same partition → Order guaranteed
Different key → Spread across partitions → Scalability
🔥 2️⃣ Real Design Thinking (IMPORTANT)

Before coding, decide:


| Use Case    | Key            |
| ----------- | -------------- |
| User events | userId / email |
| Orders      | orderId        |
| Payments    | transactionId  |
| Logs        | serviceName    |



👉 Rule:

Need ordering? → use same key
Need load balancing? → use different keys
⚡ 3️⃣ Create Topic with Partitions
kafka-topics.sh --create \
  --topic orders \
  --partitions 3 \
  --replication-factor 1 \
  --bootstrap-server localhost:9092
🧠 4️⃣ Producer Code (Partitioning Logic)

Using KafkaJS

const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['localhost:9092'],
});

const producer = kafka.producer();

async function sendOrder(order) {
  await producer.connect();

  await producer.send({
    topic: 'orders',
    messages: [
      {
        key: order.userId,   // 🔥 Partition key
        value: JSON.stringify(order),
      },
    ],
  });

  console.log(`Sent order for user: ${order.userId}`);
}

sendOrder({ userId: "user1", amount: 100 });
🎯 How Kafka decides partition internally

Kafka uses:

hash(key) % number_of_partitions

👉 Example:

hash("user1") % 3 = partition 2

So:

"user1" → always partition 2
"user2" → maybe partition 0