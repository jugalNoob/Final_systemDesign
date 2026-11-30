const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'my-app',
  brokers: ['199.999.9.9092'], // Kafka broker address
  connectionTimeout: 3000,
});

module.exports = kafka;
