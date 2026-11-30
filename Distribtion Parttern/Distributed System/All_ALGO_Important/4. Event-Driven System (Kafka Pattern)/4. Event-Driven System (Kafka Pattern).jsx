⚙️ 4. Event-Driven System (Kafka Pattern)
📌 Used in:
Instagram post creation
payment systems
notifications
✅ Producer
import { Kafka } from "kafkajs";

const kafka = new Kafka({ clientId: "app", brokers: ["localhost:9092"] });
const producer = kafka.producer();

export async function sendEvent(topic, message) {
  await producer.connect();

  await producer.send({
    topic,
    messages: [
      {
        key: message.userId,
        value: JSON.stringify(message)
      }
    ]
  });
}

✅ Consumer
const consumer = kafka.consumer({ groupId: "feed-group" });

await consumer.connect();
await consumer.subscribe({ topic: "new_post" });

await consumer.run({
  eachMessage: async ({ message }) => {
    const data = JSON.parse(message.value.toString());

    console.log("Processing post:", data);
  }
});

💡 Interview line:

“Kafka decouples services using pub-sub and ensures scalability with partitioning”