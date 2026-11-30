// kafka/producer.js
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: ['localhost:9092'] // replace with your Kafka brokers
});

const producer = kafka.producer();

async function connectKafka() {
  await producer.connect();
}

async function publishEvent(topic, message) {
  await producer.send({
    topic,
    messages: [
      {
        key: String(message.orderId),
        value: JSON.stringify(message),
      },
    ],
  });
}

module.exports = { producer, connectKafka, publishEvent };
