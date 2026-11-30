7️⃣ Distributed System Concepts

Very important for senior interviews.

Distributed.System
 ├── Consistency
 ├── Availability
 ├── Partition
 ├── Race Condition
 ├── Atomic Operation
 └── Locking

7️⃣ Distributed System Concepts in BullMQ
Distributed.System
 ├── Consistency
 ├── Availability
 ├── Partition
 ├── Race Condition
 ├── Atomic Operation
 └── Locking
1. Consistency

All workers should see the same queue state.

Example:

Worker A
Worker B
Worker C

All connected to Redis

Job:

Job #101

Only one worker should process it.

Worker A → ACTIVE
Worker B → Cannot process
Worker C → Cannot process

Redis ensures everyone sees the same state.

Interview Answer
Consistency means all workers observe the same queue data and job state.
2. Availability

System continues working even if some workers fail.

Example:

Worker A ❌ Crash
Worker B ✅ Running
Worker C ✅ Running

Jobs continue processing.

Queue still works
BullMQ
Redis stores jobs
Workers can come and go
Interview Answer
Availability means jobs can still be processed even when some workers fail.
3. Partition (Network Partition)

A worker loses connection to Redis.

Example:

Worker A
    │
    X
    │
 Redis

Worker cannot update job status.

BullMQ detects:

ACTIVE
   ↓
STALLED
   ↓
WAITING

Another worker processes it.

Interview Answer
A network partition occurs when workers cannot communicate with Redis.
BullMQ handles this using stalled job detection.
4. Race Condition

Most common distributed-system interview question.

Suppose:

Product Stock = 1

Two workers:

Worker A
Worker B

Both read:

Stock = 1

Both try:

Buy Product

Result:

Overselling

This is a race condition.

In BullMQ

Without protection:

Worker A processes
Worker B processes

Same resource updated twice
Interview Answer
Race condition occurs when multiple workers modify the same data simultaneously.
5. Atomic Operation

Operation must complete entirely or not at all.

Example:

Deduct Balance
Create Order
Send Event

Bad:

Balance deducted
Order failed

Data becomes inconsistent.

Redis Atomic Operations
await redis.incr("views");

INCR is atomic.

No worker can interrupt it.

BullMQ

Job movement:

WAITING
  ↓
ACTIVE

is done atomically in Redis.

Interview Answer
Atomic operations prevent partial updates and ensure data integrity.
6. Locking

Most important BullMQ concept.

When a worker picks a job:

WAITING
   ↓
ACTIVE

BullMQ creates a lock.

Job #101

Locked by Worker A

Now:

Worker B
Worker C

cannot process it.

Example
Worker A
    │
    └── Lock Job #101

Result:

Only Worker A executes
If Worker Crashes

Lock expires.

ACTIVE
   ↓
STALLED
   ↓
WAITING

Another worker acquires lock.

Lock Lifecycle
WAITING
   │
   ▼
Worker Picks Job
   │
   ▼
LOCK CREATED
   │
   ▼
ACTIVE
   │
   ├── COMPLETED
   │
   └── FAILED

Worker Crash
   │
   ▼
LOCK EXPIRES
   │
   ▼
STALLED
   │
   ▼
WAITING
Real-World Example
Payment System
User clicks Pay

Queue:

Process Payment

Workers:

Worker A
Worker B
Worker C

Without lock:

Charge ₹100
Charge ₹100 again
Charge ₹100 again

Customer charged 3 times.

With BullMQ lock:

Worker A gets lock
Worker B blocked
Worker C blocked

Only one payment executes.