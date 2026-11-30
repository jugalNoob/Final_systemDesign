Yes, exactly.

The Admin API does not store offsets itself. It queries Kafka and retrieves information about both:

Broker offsets (latest offsets)
Consumer group committed offsets

Think of it like this:

                 Kafka Broker
              -----------------
Partition 0

Offset 0
Offset 1
Offset 2
Offset 3
Offset 4
Offset 5
Offset 6
Offset 7
Offset 8  ← Latest Offset

Consumer group:

signup-group

Processed:
0 ✓
1 ✓
2 ✓
3 ✓
4 ✓
5 ✓

Committed Offset = 5

Then Admin API asks Kafka:

const latestOffsets =
  await admin.fetchTopicOffsets("signUp_user");

const committedOffsets =
  await admin.fetchOffsets({
    groupId: "signup-group",
    topic: "signUp_user"
  });

and gets something like:

latestOffsets
[
  { partition: 0, offset: '8' }
]
committedOffsets
[
  { partition: 0, offset: '5' }
]

Now you can calculate:

lag = 8 - 5;

Result:

Lag = 3
Easy Interview Answer

If an interviewer asks:

How do you monitor Kafka consumer lag?

You can say:

Kafka brokers maintain the latest offsets for each partition, and consumer groups maintain committed offsets representing their progress. Using the Kafka Admin API, I can fetch both values and calculate consumer lag as:

lag = latestOffset - committedOffset.

What Admin Can See

Admin APIs can retrieve:

Topics
Partitions
Latest Offsets
Consumer Groups
Committed Offsets
Lag (calculated)
Broker Metadata

That's why monitoring tools like:

Grafana
Prometheus
AKHQ
Kafka UI

use Admin APIs (or Kafka internals) to show lag dashboards.