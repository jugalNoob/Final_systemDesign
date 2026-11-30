1. Queue Depth
Meaning

How many jobs are waiting in the queue.

WAITING = Queue Depth

Example:

Waiting Jobs = 10

Healthy.

Example:

Waiting Jobs = 50000

Problem.

Workers cannot keep up.

Check Queue Depth
const waiting = await queue.getWaitingCount();

console.log(waiting);
Real World Example

E-commerce:

Orders per second = 1000
Workers process = 200/sec

Result:

Queue Depth grows
1000
2000
5000
10000

This indicates a bottleneck.

Interview Answer
Queue Depth is the number of jobs waiting to be processed.

A rapidly growing queue depth usually indicates
insufficient workers or slow job execution.
2. Worker Health
Meaning

Are workers alive and processing jobs?

Example:

Worker A ✅
Worker B ✅
Worker C ❌

Worker C crashed.

What to Monitor
CPU Usage
Memory Usage
Redis Connection
Heartbeat
Active Jobs
Example
Worker A
  Active Jobs = 100

Worker B
  Active Jobs = 0

Maybe Worker B is stuck.

Interview Answer
Worker Health monitoring ensures workers are alive,
connected to Redis, and processing jobs normally.
3. Failure Rate
Meaning

Percentage of jobs failing.

Formula:

Failed Jobs / Total Jobs × 100

Example:

Total Jobs = 1000
Failed Jobs = 50
Failure Rate = 5%
BullMQ Event
queueEvents.on("failed", ({ jobId, failedReason }) => {
  console.log(jobId, failedReason);
});
Real World Example

Email Service:

1000 emails

Result:

950 Success
50 Failed

Failure Rate:

5%

If suddenly:

500 Failed

Something is wrong:

SMTP Down
API Down
Database Down
Interview Answer
Failure Rate measures the percentage of failed jobs
and helps detect service degradation.
4. Throughput
Meaning

How many jobs are processed per unit time.

Formula:

Jobs Processed / Time
Example
1000 jobs
10 seconds

Throughput:

100 jobs/sec
Real World Example

Payment System:

5000 payments/minute

Workers:

Process 5000/minute

System healthy.

If:

Incoming = 5000/min
Processed = 1000/min

Queue grows rapidly.

Interview Answer
Throughput measures how many jobs are processed
successfully in a given period.
5. Latency
Meaning

How long a job waits before processing starts.

Most important metric for user experience.

Example

Job created:

10:00:00

Worker starts:

10:00:05

Latency:

5 seconds
Another Example
User uploads image

Job enters queue.

10:00

Processing begins:

10:05

Latency:

5 minutes

User will notice delays.

Formula
Latency =
Job Start Time - Job Creation Time
Interview Answer
Latency is the delay between job creation
and job execution.