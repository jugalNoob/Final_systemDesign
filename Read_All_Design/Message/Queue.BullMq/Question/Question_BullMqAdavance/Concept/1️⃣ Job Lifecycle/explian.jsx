BullMQ Job Lifecycle
Producer
   │
   ▼
WAITING
   │
   ▼
ACTIVE
   │
   ├── COMPLETED
   │
   ├── FAILED
   │
   └── STALLED
          │
          ▼
       WAITING

DELAYED ─────► WAITING


1. WAITING

Job is added to the queue but no
 worker has picked it yet.

await queue.add("sendEmail", {
  email: "test@gmail.com"
});

State:

WAITING

Example:

1000 emails added

Only 5 workers available


995 jobs → WAITING


5 jobs → ACTIVE

2. ACTIVE

Worker picks a job and starts processing.

const worker = new Worker("email", async job => {
   console.log(job.data);
});

State:

ACTIVE

Example:

Send Email Job

Worker starts sending email

Status = ACTIVE

3. COMPLETED

Job processed successfully.

return "Email Sent";

State:

COMPLETED

Example:

Email sent successfully

WAITING → ACTIVE → COMPLETED


4. FAILED

Job throws an error.

throw new Error("SMTP Server Down");

State:

FAILED

Example:

Email service unavailable

WAITING
   ↓
ACTIVE
   ↓
FAILED


5. DELAYED

Job scheduled for future execution.

await queue.add(
  "reminder",
  { userId: 1 },
  {
    delay: 60000
  }
);

Meaning:

Run after 60 seconds

State:

DELAYED

Flow:

DELAYED
   ↓
WAITING
   ↓
ACTIVE

Example:

Send OTP after 1 minute



6. STALLED

Worker crashes while processing.

Example:

Worker started job

Server crashed

Job never completed

BullMQ detects this.

ACTIVE
   ↓
STALLED
   ↓
WAITING

Then another worker can process it.

Real-World Example
Food Delivery
Order Placed
     ↓
WAITING

Restaurant Accepts
     ↓
ACTIVE

Food Prepared
     ↓
COMPLETED

If restaurant system crashes:

ACTIVE
   ↓
STALLED
   ↓
WAITING

Another worker picks it.

BullMQ Topics Frequently Asked in Interviews
Queue
const queue = new Queue("email");
Worker
const worker = new Worker("email", async job => {
});
Job
queue.add("sendEmail", data);
Retry Jobs
await queue.add(
  "sendEmail",
  data,
  {
    attempts: 3
  }
);

Flow:

FAILED
   ↓
RETRY
   ↓
ACTIVE
Backoff Strategy
await queue.add(
  "sendEmail",
  data,
  {
    attempts: 5,
    backoff: {
      type: "exponential",
      delay: 1000
    }
  }
);

Retries:

1s
2s
4s
8s
16s
Concurrency
const worker = new Worker(
  "email",
  async job => {},
  {
    concurrency: 10
  }
);

Meaning:

1 worker
10 jobs simultaneously
Rate Limiting
const worker = new Worker(
  "email",
  async job => {},
  {
    limiter: {
      max: 100,
      duration: 1000
    }
  }
);

Meaning:

100 jobs per second
Priority Jobs
await queue.add(
  "payment",
  data,
  {
    priority: 1
  }
);

Higher priority executes first.

Repeatable Jobs


await queue.add(
  "cleanup",
  {},
  {
    repeat: {
      every: 60000
    }
  }
);

Runs every minute.

Queue Events
const queueEvents = new QueueEvents("email");

queueEvents.on("completed", ({ jobId }) => {
  console.log(jobId);
});

Used for:

completed
failed
active
waiting
stalled


:::::::::::::::::::::::::::::::::::::::::::::::::::

Queue
Worker
Job Lifecycle
Retries
Backoff
Concurrency
Rate Limiting
Delayed Jobs
Repeatable Jobs
Redis Internals
Queue Events