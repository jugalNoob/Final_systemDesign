const { Queue, Worker, FlowProducer } = require('bullmq');
const IORedis = require('ioredis');

const connection = new IORedis();

// Step 1 Queue
const validateQueue = new Queue('validateQueue', { connection });

// Step 2 Queue
const paymentQueue = new Queue('paymentQueue', { connection });

// Step 3 Queue
const emailQueue = new Queue('emailQueue', { connection });
