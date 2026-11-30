Stalled Job = A job that was picked by a worker, but the worker disappeared before finishing it.

Think:

Waiting
   ↓
Active
   ↓
❌ Worker Crash

Now BullMQ doesn't know if the job finished or not.

Example

Worker-A takes a job:

Waiting
   ↓
Active

Job-1

Worker starts:

Send Email...

Suddenly:

Worker-A ❌ Crash

Maybe:

Server restarted
Docker container stopped
Node.js process crashed
Machine lost power
How BullMQ Detects It

When a worker processes a job, it keeps renewing a lock.

Job-1
Lock = Worker-A

BullMQ periodically checks:

Is the lock still being renewed?

If not:

Lock expired ❌

BullMQ concludes:

Worker is gone

and marks the job as:

Stalled Job
What Happens Next?

BullMQ moves it back to waiting:

Active
   ↓
Stalled
   ↓
Waiting

Another worker can process it:

Worker-B
   ↓
Job-1
Complete Flow
Producer
   ↓
Waiting
   ↓
Worker-A
   ↓
Active
   ↓
Worker-A Crash ❌
   ↓
Lock Expired
   ↓
Stalled
   ↓
Waiting
   ↓
Worker-B
   ↓
Completed ✅
Why Is This Important?

Without stalled-job detection:

Worker-A crashes
   ↓
Job stays Active forever

The job would be lost.

With stalled-job detection:

Worker-A crashes
   ↓
BullMQ detects it
   ↓
Requeue job
   ↓
Worker-B finishes it
Easy Interview Answer

A stalled job is a job that was in the Active state, but the worker processing it crashed or stopped renewing its lock. BullMQ detects the expired lock, marks the job as stalled, and requeues it so another worker can process it.

Job Lifecycle Including Stalled
Waiting
   ↓
Active
   ↓
Completed ✅

or

Waiting
   ↓
Active
   ↓
Failed ❌

or

Waiting
   ↓
Active
   ↓
Stalled ⚠️
   ↓
Waiting
   ↓
Another Worker