1️⃣ Single Consumer (No Consumer Group)#
1️⃣ Single Consumer (No Consumer Group)

A single consumer reads from all partitions of a topic alone.

const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'single-consumer-app',
  brokers: ['localhost:9092']
});

async function runSingleConsumer() {
  const consumer = kafka.consumer({ groupId: undefined }); // No group

  await consumer.connect();
  await consumer.subscribe({ topic: 'signUp_user', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const value = message.value.toString();
      console.log(`[Single Consumer] Partition: ${partition}, Value: ${value}`);
    }
  });
}

runSingleConsumer();

✅ Behavior:

Reads all partitions of signUp_user by itself.

If you start another single consumer instance, it will also read all partitions, so messages may be processed twice (not safe for production).

No offset tracking by consumer group → you must handle offsets manually if you want restart/resume.