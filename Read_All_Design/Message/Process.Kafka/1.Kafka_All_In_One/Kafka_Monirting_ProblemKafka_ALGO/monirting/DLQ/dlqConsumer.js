const kafka = require('../client/client');
const { sendMessage } = require('../producer/producer'); // Reuse producer to send back to main topic if needed

async function initDLQConsumer() {
  const consumer = kafka.consumer({ groupId: 'signup-dlq-group' });
  await consumer.connect();
  await consumer.subscribe({ topic: 'signUp_user_DLQ', fromBeginning: true });

  console.log('📌 DLQ Consumer connected and listening...');

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const key = message.key?.toString() || 'null';
      const value = message.value?.toString();

      try {
        const dlqData = JSON.parse(value);
        console.log('🔄 DLQ message received:', dlqData);

        // Example: Attempt to fix the failed message
        const originalMessage = JSON.parse(dlqData.originalMessage);

        // Add missing fields or fix errors (example: add a default email)
        if (!originalMessage.email) {
          originalMessage.email = 'default@example.com';
        }

        // Resend to main topic
        await sendMessage('signUp_user', originalMessage);
        console.log('✅ DLQ message reprocessed and sent to main topic:', originalMessage);
      } catch (err) {
        console.error('❌ Failed to process DLQ message:', err.message);
        // Optionally, you can move this to a "DLQ of DLQ" topic for manual inspection
      }
    },
  });
}

initDLQConsumer().catch(console.error);
