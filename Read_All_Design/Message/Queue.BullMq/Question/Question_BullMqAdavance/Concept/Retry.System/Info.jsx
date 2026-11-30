How Retry Works in BullMQ

Very important queue-system concept.

Your question:

If one job retries,
do other jobs wait?

Answer:

NO.
Usually other jobs continue processing.


::--::: Important 

Example Queue
Job1
Job2
Job3

Worker processes:

Job1 ❌ failed

BullMQ moves Job1 to:

retry/delayed state

Meanwhile:

Worker continues Job2 and Job3

Queue does NOT stop entirely.


::--::

Retry Flow Internally

Suppose:

await queue.add("send-email", data, {
   attempts: 3,
   backoff: {
      type: "fixed",
      delay: 5000
   }
});


Step-by-Step Flow

Step 1

Job enters queue.

WAITING

Step 2

Worker picks job.

ACTIVE

Step 3

Job fails.

throw Error()


BullMQ Checks

attempts left?

YES.


Step 4

Job moved to delayed/retry set.

DELAYED

BullMQ stores retry timestamp in Redis.


Meanwhile Other Jobs Continue
Job2 ✅
Job3 ✅
Job4 ✅

Queue processing continues normally.


After Delay

Example:

5 seconds later

BullMQ moves failed job back to:

WAITING

Worker retries again.

::----:::

Important Concept

Retry job does NOT block entire queue.

This is asynchronous queue processing.

Visual Flow

Job1 → FAIL
        ↓
    DELAYED RETRY

Meanwhile:

Job2 → PROCESS
Job3 → PROCESS

::--::

What If Only One Worker Exists?

Then:

Worker retries later

but still processes next available jobs first.

BullMQ worker is non-blocking.



Example Timeline
10:00  Job1 FAIL
10:00  Job1 delayed 5 sec

10:01  Job2 processed
10:02  Job3 processed

10:05  Retry Job1


::--::

Important Redis Internal Concept

BullMQ stores retry jobs in:

Sorted Set (ZSET)

because retries depend on timestamps.

::-::

Backoff Meaning

Controls retry timing.


::-::

Fixed Backoff
delay: 5000

Retry every 5 sec.


::-::

Exponential Backoff
Try1 → 5 sec
Try2 → 10 sec
Try3 → 20 sec

Useful for:

APIs
email servers
payment gateways


::--::

Why Important?

Without delay:

system may spam retries continuously

causing:

CPU spikes
API overload
cascading failures



::--::

What Happens After Max Attempts?

Example:

attempts: 3

After all retries fail:

FAILED state permanently


::--::

Real Company Design

Often companies use:

FAILED QUEUE

or

Dead Letter Queue (DLQ)

for permanently failed jobs.



::-::

Important Interview Concept


| Feature         | Benefit                    |
| --------------- | -------------------------- |
| reliability     | temporary failures recover |
| resilience      | system survives outages    |
| fault tolerance | auto recovery              |




Easy One-Line Understanding

When a BullMQ job fails:

It moves to delayed retry state while other jobs continue processing normally.

