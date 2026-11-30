📦 5️⃣ Consumer (Partition Awareness)
const consumer = kafka.consumer({ groupId: 'order-group' });

await consumer.connect();
await consumer.subscribe({ topic: 'orders', fromBeginning: true });

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    console.log(`Partition: ${partition}`);
    console.log(`Key: ${message.key.toString()}`);
    console.log(`Value: ${message.value.toString()}`);
  },
});

