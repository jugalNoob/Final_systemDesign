🚀 STEP 2 — Producer (Node.js)

Simulates traffic spike (causes lag + retry pressure)

const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "producer-app",
  brokers: ["localhost:9092"]
});

const producer = kafka.producer();

async function sendMessages() {
  await producer.connect();

  let i = 0;

  setInterval(async () => {
    const message = {
      id: i++,
      user: "user-" + (i % 5),
      amount: Math.floor(Math.random() * 1000)
    };

    await producer.send({
      topic: "orders-topic",
      messages: [
        {
          key: message.user,
          value: JSON.stringify(message)
        }
      ]
    });

    console.log("Produced:", message);
  }, 50); // 🔥 HIGH RATE = lag simulation
}

sendMessages();
