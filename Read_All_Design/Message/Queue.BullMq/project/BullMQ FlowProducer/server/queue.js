Perfect! Let’s build a true fan-out multi-queue system using BullMQ + FlowProducer. This will handle welcome emails, email OTPs, and SMS OTPs in a clean, scalable way.

🔹 1️⃣ Setup Queues
queues/emailQueue.js
const { Queue } = require('bullmq');
const connection = require('./redisConnection');

const emailQueue = new Queue('emailQueue', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 3000 },
    removeOnComplete: 50,
    removeOnFail: false,
  },
});

module.exports = emailQueue;

queues/smsQueue.js
const { Queue } = require('bullmq');
const connection = require('./redisConnection');

const smsQueue = new Queue('smsQueue', { connection });

module.exports = smsQueue;
