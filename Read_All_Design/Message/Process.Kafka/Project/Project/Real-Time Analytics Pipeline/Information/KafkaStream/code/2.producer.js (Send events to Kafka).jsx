📌 producer.js (Send events to Kafka)
const kafka = require("./Run Kafka (Docker)");

const producer = kafka.producer();

async function initProducer() {
  await producer.connect();
  console.log("✅ Producer connected");
}

async function sendEvent(event) {
  await producer.send({
    topic: "click-events",
    messages: [
      {
        key: event.productId,
        value: JSON.stringify(event)
      }
    ]
  });

  console.log("📩 Event sent:", event);
}

module.exports = { initProducer, sendEvent };