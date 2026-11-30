7️⃣ Distributed System Concepts

Very important for senior interviews.

Distributed.System
 ├── Consistency
 ├── Availability
 ├── Partition
 ├── Race Condition
 ├── Atomic Operation
 └── Locking



 Senior-Level Interview Question
Q: How does BullMQ ensure a job is not processed by multiple workers?

Answer:

BullMQ uses Redis-based distributed locking.

When a worker moves a job from WAITING to ACTIVE,
it acquires a lock on that job.

Other workers cannot process the same job.

If the worker crashes, the lock expires,
the job becomes STALLED and is re-queued.
Most Important Concepts to Remember
Consistency
  ↓
Availability
  ↓
Network Partition
  ↓
Race Condition
  ↓
Atomic Operations
  ↓
Distributed Locking
  ↓
Stalled Jobs

For senior Node.js/backend interviews, the topics that come up most often around BullMQ are race conditions, distributed locking, atomic operations, and stalled-job recovery, because they directly affect correctness in a multi-worker production system.