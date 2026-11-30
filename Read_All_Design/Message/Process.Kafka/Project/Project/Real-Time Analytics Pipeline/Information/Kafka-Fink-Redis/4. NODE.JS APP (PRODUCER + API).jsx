🚀 4. NODE.JS APP (PRODUCER + API)
📌 install deps
npm install express kafkajs ioredis

📌 kafka.js
const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "node-app",
  brokers: ["kafka:9092"]
});

module.exports = kafka;