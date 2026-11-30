





export const emailQueue = new Queue('send-welcome-email', {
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

Queue name: 'send-welcome-email' — unique identifier for this queue.

connection: uses the Redis connection we just created.

defaultJobOptions: default settings for jobs in this queue:


| Option                 | Explanation                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------- |
| `attempts: 3`          | Retry the job up to 3 times if it fails.                                                          |
| `backoff`              | Wait before retrying. Here, exponential backoff means the delay doubles each retry: 2s → 4s → 8s. |
| `removeOnComplete: 45` | Automatically remove completed jobs from Redis after 45 jobs. Keeps Redis memory clean.           |
| `removeOnFail: false`  | Failed jobs stay in Redis for debugging purposes.                                                 |







5️⃣ Why this is useful for interviews

You can explain like this:

"This file sets up a background job queue using BullMQ and Redis. Instead of sending 
emails synchronously, we push the task to a queue. The queue retries failed jobs, cleans
 up old completed jobs to save memory, and keeps failed jobs for debugging. This improves 
 performance, reliability, and scalability of the system."




 6️⃣ Extra points to mention

You can have multiple queues for different purposes, e.g., smsQueue, reportQueue.

Can scale workers horizontally — multiple Node.js instances can process jobs from the same Redis queue.

Works well in microservices or event-driven architectures.