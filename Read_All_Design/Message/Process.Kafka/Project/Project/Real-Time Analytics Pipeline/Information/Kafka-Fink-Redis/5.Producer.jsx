producer.js


📌 producer.js
const kafka = require("./kafka");

const producer = kafka.producer();

async function initProducer() {
  await producer.connect();
  console.log("Producer connected");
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
}

module.exports = { initProducer, sendEvent };
