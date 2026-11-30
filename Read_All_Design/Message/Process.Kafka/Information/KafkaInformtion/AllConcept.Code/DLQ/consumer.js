const kafka = require('../client/client');
const { Kafka } = require('kafkajs');

async function initConsumer() {
  const consumer = kafka.consumer({ groupId: 'signup-group' });
  const dlqProducer = kafka.producer();

  await consumer.connect();
  await dlqProducer.connect();

  await consumer.subscribe({ topic: 'signUp_user', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const key = message.key?.toString() || 'null';
      const value = message.value?.toString();

      try {
        const data = JSON.parse(value);

        // Simulate processing logic
        if (!data.email) throw new Error('Missing email');

        console.log(`✅ Processed message:`, data);
      } catch (err) {
        console.error(`❌ Failed processing message: ${err.message}`);

        // Send to DLQ
        await dlqProducer.send({
          topic: `${topic}_DLQ`,
          messages: [
            {
              key,
              value: JSON.stringify({
                originalMessage: value,
                error: err.message,
                timestamp: new Date().toISOString(),
              }),
            },
          ],
        });
        console.log(`📦 Sent to DLQ: ${topic}_DLQ`);
      }
    },
  });
}

initConsumer().catch(console.error);
