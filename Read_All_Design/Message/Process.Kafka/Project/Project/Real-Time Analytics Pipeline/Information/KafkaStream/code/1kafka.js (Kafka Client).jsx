🚀 2. Kafka Setup (Producer + Consumer in same app)
📌 kafka.js (Kafka Client)
const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "analytics-app",
  brokers: ["localhost:9092"]
});

module.exports = kafka;


