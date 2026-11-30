🚀 1️⃣ Goal

👉 Instead of ONE queue:

notificationQueue ❌


👉 We create MULTIPLE queues:

emailQueue
smsQueue
otpQueue


✔ Each queue = separate responsibility
✔ Each can scale independently

🟢 2️⃣ Create Multiple Queues
📧 emailQueue.js
const { Queue } = require('bullmq');
const connection = require('./redisConnection');

const emailQueue = new Queue('emailQueue', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 3000 },
  },
});

module.exports = emailQueue;

📱 smsQueue.js
const { Queue } = require('bullmq');
const connection = require('./redisConnection');

const smsQueue = new Queue('smsQueue', {
  connection,
});

module.exports = smsQueue;

🔐 otpQueue.js (optional)
const { Queue } = require('bullmq');
const connection = require('./redisConnection');

const otpQueue = new Queue('otpQueue', {
  connection,
});

module.exports = otpQueue;

🔥 3️⃣ Update Your API

👉 Instead of one queue:

await notificationQueue.add(...)