BullMQ Interview/Concept Questions
Basic Concepts
What is BullMQ?
Why do we use BullMQ in backend systems?
What problem does BullMQ solve?
What is a queue?
What is a job in BullMQ?
What is the difference between queue and job?
What is a producer in BullMQ?
What is a worker in BullMQ?
What is the role of Redis in BullMQ?
Why is Redis fast for queue systems?
Flow-Based Questions
Explain full BullMQ flow step by step.
What happens internally when queue.add() is called?
Where is job data stored?
How does worker get jobs from Redis?
What happens after worker picks a job?
Explain WAITING → ACTIVE → COMPLETED flow.
What happens if worker crashes during processing?
How does BullMQ prevent duplicate processing?
How does BullMQ know job is completed?
What happens when job fails?
Job Questions
What information does a BullMQ job contain?
Difference between job data and job metadata?
What is jobId?
Can two jobs have same jobId?
What is delayed job?
What is repeatable job?
What is priority job?
What is bulk job insertion?
What is job locking?
What is stalled job?
Retry Questions
What is retry mechanism in BullMQ?
Why retries are important?
What is exponential backoff?
Difference between fixed delay and exponential delay?
What happens after maximum retry attempts?
How does BullMQ store retry information?
What is dead-letter queue concept?
Worker Questions
Can multiple workers process same queue?
How does BullMQ distribute jobs among workers?
What is worker concurrency?
Difference between concurrency and parallelism?
What happens when worker is slow?
What is horizontal scaling in BullMQ?
How can we scale workers?
What is sandboxed processor?
How does BullMQ handle CPU-heavy jobs?
Redis Internal Questions
Which Redis data structures are used internally in BullMQ?
Why does BullMQ use Redis lists?
Why does BullMQ use sorted sets?
What Redis keys does BullMQ create internally?

Example:

bull:emailQueue:wait
bull:emailQueue:active
What happens if Redis server goes down?
Is BullMQ persistent?
How does Redis persistence affect BullMQ?
Architecture Questions
When should we use BullMQ?
When should we NOT use BullMQ?
Difference between synchronous and asynchronous processing?
Why background jobs improve scalability?
Why should heavy tasks not run directly in API?
Explain BullMQ architecture.
How does BullMQ improve performance?
Real-World Questions
Real-world use cases of BullMQ?
How is BullMQ used in email systems?
How is BullMQ used in notification systems?
How is BullMQ used in payment retry systems?
How is BullMQ used in video processing?
How is BullMQ used in image compression?
How is BullMQ used in analytics systems?
Advanced Questions
Difference between Bull and BullMQ?
Difference between BullMQ and Kafka?
Difference between BullMQ and RabbitMQ?
Queue vs Pub/Sub?
Queue vs Event Streaming?
Can BullMQ guarantee exactly-once processing?
What is idempotency in BullMQ?
How to avoid duplicate jobs?
What are rate limiters in BullMQ?
What is queue scheduler?
What is flow producer?
What are parent-child jobs?
How monitoring works in BullMQ?
Scenario-Based Questions
If 1 million jobs come suddenly, what happens?
How would you scale BullMQ for high traffic?
How would you design email retry architecture?
How would you handle failed jobs?
How would you process large video uploads?
How would you design distributed workers?
What happens if worker dies after processing but before marking completed?
How to ensure payment jobs are not duplicated?
How to monitor queue health?
How to optimize Redis memory for BullMQ?
Deep Internal Questions
How does BullMQ locking mechanism work?
How does BullMQ detect stalled jobs?
How BullMQ uses Lua scripts internally?
Why Lua scripts are important in BullMQ?
What is atomic operation in BullMQ?
How BullMQ achieves reliability?
How BullMQ handles race conditions?
What happens internally during retry?
What is event-driven processing in BullMQ?
Explain BullMQ internals from producer to worker in detail.