const kafka = require("../client/client");

const producer = kafka.producer();

async function initProducer() {
  await producer.connect();
  console.log("✅ Kafka Producer connected");
}

async function sendMessage(topic, message) {
  await producer.send({
    topic,
    messages: [
      { key: message.email || "null", value: JSON.stringify(message) },
    ],
  });
  console.log(`📩 Sent to ${topic}:`, message);
}

async function disconnectProducer() {
  await producer.disconnect();
  console.log("✅ Producer disconnected");
}

module.exports = { initProducer, sendMessage, disconnectProducer };
