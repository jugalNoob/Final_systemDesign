//  queues/emailQueue.js
import { Queue } from 'bullmq';
import IORedis from 'ioredis';

 export const connection = new IORedis({
  host: process.env.REDIS_HOST || 'localhost',
  port: process.env.REDIS_PORT || 6379,
  maxRetriesPerRequest: null,
});

export const phoneQueue = new Queue('send-phone', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000
    },
    removeOnComplete: 45,
    removeOnFail: false
  }
});
