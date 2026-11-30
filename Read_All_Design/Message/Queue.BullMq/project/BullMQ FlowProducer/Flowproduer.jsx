const flow = new FlowProducer();
7. What is the difference between a Queue and a Flow (FlowProducer) in BullMQ?

Queue → Simple job container where jobs are processed independently.

Flow (FlowProducer) → Supports job dependencies (DAG – Directed Acyclic Graph).

Example: Job B should only run after Job A completes.

Useful for workflows or pipelines (ETL, multi-step processing).

Example:

const flow = new FlowProducer();
await flow.add({
  name: "parentJob",
  queueName: "queue1",
  children: [
    { name: "childJob1", queueName: "queue2" },
    { name: "childJob2", queueName: "queue3" }
  ]
});



8. How do you pause, resume, or clean jobs from a queue?

Pause Queue:

await queue.pause();

Resume Queue:

await queue.resume();


Clean jobs (remove completed/failed jobs):

await queue.clean(1000, "completed"); // remove completed jobs older than 1 sec
await queue.clean(1000, "failed");    // remove failed jobs


Remove a specific job:

const job = await queue.getJob(jobId);
await job.remove();