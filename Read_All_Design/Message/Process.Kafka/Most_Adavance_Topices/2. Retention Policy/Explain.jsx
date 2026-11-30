2. Retention Policy in Kafka

Retention Policy means:

How long Kafka keeps messages before deleting them.

Kafka does not delete messages immediately after a consumer reads them.

This is very different from traditional queues.


::::::::-------------:::::::::::::::::::

Example

Producer sends:

Offset 0 -> Order A
Offset 1 -> Order B
Offset 2 -> Order C

Consumer reads all messages.

Consumer ✅ Read

Messages are still stored in Kafka.

Offset 0 -> Order A
Offset 1 -> Order B
Offset 2 -> Order C

Why?

Because Kafka allows:

Replay
Recovery
Reprocessing


:::::::::::::::::::::::::::::::::::::::::

Retention Time

Example configuration:

retention.ms=604800000

Meaning:

7 Days

Kafka keeps messages for 7 days.

After 7 days:

Old Segments Deleted

:::::::::::::::::::::::::::::::


Retention Flow

Day 1:

Offset 0
Offset 1
Offset 2

Day 3:

Offset 0
Offset 1
Offset 2

Still available.

Day 8:

Offset 0 ❌ Deleted
Offset 1 ❌ Deleted
Offset 2 ❌ Deleted

Because retention period expired.


:::::::::::::::::::::::::::::::::::::::

Retention Works on Segments

Remember Log Segments:

Segment 1
Segment 2
Segment 3

Kafka doesn't delete messages one by one.

Instead:

Delete Segment 1

Much faster.



:::::::::::::::::::::::::::::::::::::::

after why is important page number 3 

If Retention Is Too Small

Example:

Retention = 1 Hour

Database crashes after 2 hours.

Old Messages Deleted ❌

Recovery impossible.

Startup Example

Notification Service:

Retention = 3 Days

Enough for:

Retry
Replay
Recovery

without using too much disk.

Interview Question
Q: Does Kafka delete messages after consumption?

Answer:

No.

Consumer Reads Message
      ≠
Message Deleted

Kafka keeps messages until retention rules remove them.

Relationship Between Offset and Retention

Suppose:

Offset 0
Offset 1
Offset 2
...
Offset 10000

After retention:

Offset 0 ❌
Offset 1 ❌
Offset 2 ❌

deleted.

Consumer can no longer replay them.

That's why retention directly affects recovery capability.

Easy Real-Life Example

Think of Kafka as a CCTV recorder.

Today
Yesterday
Last Week

Retention policy decides:

Keep recordings for 30 days

After 30 days:

Old recordings deleted automatically

Kafka retention works exactly like that.

Interview Answer

Retention Policy determines how long Kafka keeps messages. Kafka retains messages even after consumers read them. Messages are removed based on time (retention.ms) or size (retention.bytes) limits. Retention enables replay, recovery, auditing, and event sourcing, and Kafka performs deletion at the log-segment level for efficiency.