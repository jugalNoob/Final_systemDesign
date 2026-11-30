Great question.

You already know Kafka:

Consumer reads Offset 100
Consumer crashes ❌

After restart:

Consumer starts from Offset 100

because Kafka stores offsets.

What about BullMQ Worker Crash?

Suppose Redis contains:

Waiting Queue

Job-1
Job-2
Job-3

Worker-A picks Job-1:

Waiting
   ↓
Active

Now:

Job-1 is Active

Worker crashes before finishing.

Worker-A ❌ Crash

Question:

Who will process Job-1 now?
BullMQ Uses a Lock

When Worker-A takes Job-1:

Job-1
Lock Owner = Worker-A

Redis stores a lock.

Job-1
status = active
lock = worker-a
Crash Detection

BullMQ periodically checks:

Is Worker-A alive?

If lock expires:

Worker-A not responding

BullMQ marks the job as:

Stalled Job
Recovery

Another worker can take it.

Worker-B
    ↓
Job-1

and process it again.

Flow:

Worker-A
    ↓
Job-1 Active
    ↓
Crash ❌
    ↓
Lock Expired
    ↓
Stalled
    ↓
Worker-B
    ↓
Reprocess Job-1
Example

Email job:

{
  email: 'jugal@gmail.com'
}

Worker starts:

Send Email...

Server crashes.

Worker ❌

BullMQ sees:

Job Active
No Worker Alive

Moves it back:

Active
   ↓
Waiting

Another worker picks it.

Difference from Kafka
Kafka
Recovery = Offset

Consumer says:

Last processed = 500

Continue from:

Offset 501
BullMQ
Recovery = Stalled Job Detection

Worker says nothing.

BullMQ checks:

Active Job
+
Missing Lock
=
Worker Crashed

Then requeues the job.