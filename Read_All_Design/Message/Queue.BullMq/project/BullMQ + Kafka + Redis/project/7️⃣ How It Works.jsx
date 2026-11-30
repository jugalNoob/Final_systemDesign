7️⃣ How It Works
Step-function workflow: Validate → Payment → Email
Independent queues + workers → can scale horizontally
Retry / DLQ: Add attempts in queue options if needed
const paymentQueue = new Queue('paymentQueue', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 } // retry after 5s
  }
});

Fan-out / Event-driven: Email step publishes ORDER_COMPLETED to Kafka
Multiple consumers can handle analytics, notifications, logging