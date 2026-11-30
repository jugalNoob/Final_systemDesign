5️⃣ Workers
a) Validate Worker
// workers/validateWorker.js
const { Worker } = require('bullmq');
const connection = require('../redisConnection');

new Worker('validateQueue', async job => {
  console.log(`[Step1] Validating order ${job.data.orderId}`);
  // simulate validation
  return { validated: true };
}, { connection });


b) Payment Worker
// workers/paymentWorker.js
const { Worker } = require('bullmq');
const connection = require('../redisConnection');

new Worker('paymentQueue', async job => {
  console.log(`[Step2] Processing payment for order ${job.data.orderId}`);
  if (job.data.amount <= 0) throw new Error("Invalid amount");
  return { paid: true };
}, { connection });

c) Email Worker (with Kafka publishing)
// workers/emailWorker.js
const { Worker } = require('bullmq');
const connection = require('../redisConnection');
const { publishEvent } = require('../kafka/producer');

new Worker('emailQueue', async job => {
  console.log(`[Step3] Sending email for order ${job.data.orderId}`);
  // simulate email sending
  const result = { emailSent: true };

  // publish event to Kafka
  await publishEvent('order-events', {
    event: 'ORDER_COMPLETED',
    orderId: job.data.orderId,
    timestamp: Date.now(),
  });

  return result;
}, { connection });
