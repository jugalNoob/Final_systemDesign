// kafka/consumer.js
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'order-consumer',
  brokers: ['localhost:9092']
});

const consumer = kafka.consumer({ groupId: 'order-group' });

(async () => {
  await consumer.connect();
  await consumer.subscribe({ topic: 'order-events' });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const event = JSON.parse(message.value.toString());
      console.log('[Kafka Consumer] Received:', event);
      // fan-out tasks: analytics, notification, logging
    },
  });
})();


