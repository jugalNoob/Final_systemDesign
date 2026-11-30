const consumer = kafka.consumer({ groupId: 'signup-group' });

await consumer.run({
  eachMessage: async ({ message }) => {
    const decoded = await registry.decode(message.value);
    console.log('Decoded message:', decoded);
  }
});
