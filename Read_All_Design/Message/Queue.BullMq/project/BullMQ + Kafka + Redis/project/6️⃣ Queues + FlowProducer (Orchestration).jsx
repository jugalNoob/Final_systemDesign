6️⃣ Queues + FlowProducer (Orchestration)
// index.js
const { Queue, FlowProducer } = require('bullmq');
const connection = require('./redisConnection');
const { connectKafka } = require('./kafka/producer');

// Queues
const validateQueue = new Queue('validateQueue', { connection });
const paymentQueue = new Queue('paymentQueue', { connection });
const emailQueue = new Queue('emailQueue', { connection });

// FlowProducer
const flowProducer = new FlowProducer({ connection });

async function createOrderFlow(orderId, amount) {
  await flowProducer.add({
    name: 'orderFlow',
    queueName: 'validateQueue',
    data: { orderId, amount },
    children: [
      {
        name: 'paymentStep',
        queueName: 'paymentQueue',
        data: { orderId, amount },
        children: [
          {
            name: 'emailStep',
            queueName: 'emailQueue',
            data: { orderId },
          }
        ]
      }
    ]
  });

  console.log(`[Flow] Order flow created for order ${orderId}`);
}

// Start Kafka & run flow
(async () => {
  await connectKafka();

  // create multiple order flows
  await createOrderFlow(101, 50);
  await createOrderFlow(102, 120);
})();
