Recovery

Great question.

You already know Kafka:

Consumer reads Offset 100

Consumer crashes ❌

After restart:

Consumer starts from Offset 100

because Kafka stores offsets.


::::::::::::::::::::::::::::::::::::::::::::::::::::::::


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

Interview Answer

Kafka Recovery

Consumer crash
↓
Restart
↓
Read from saved offset

BullMQ Recovery

Worker crash
↓
Job remains active
↓
Lock expires
↓
Job marked stalled
↓
Moved back to waiting
↓
Another worker processes it

So Kafka recovers using offsets, while BullMQ recovers using job locks and stalled-job detection.