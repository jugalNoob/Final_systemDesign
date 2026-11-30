Problem 1: Consumer Crash

Suppose:

Offset 0 -> Processed
Offset 1 -> Processed
Offset 2 -> Processed
Offset 3 -> Processing

Consumer crashes.

Consumer ❌

Without offsets:

Where should I start?

Nobody knows.

With offsets:

Last committed offset = 2

After restart:

Start from offset 3

No data loss.

Problem 2: Prevent Duplicate Processing

Suppose:

Offset 10 -> Email Sent
Offset 11 -> Email Sent
Offset 12 -> Email Sent

Consumer restarts.

Kafka checks:

Last committed offset = 12

Starts from:

Offset 13

So offsets help avoid re-reading already processed messages.

Problem 3: Consumer Lag

Topic:

Latest Offset = 10000

Consumer:

Current Offset = 8000

Lag:

10000 - 8000 = 2000

Kafka calculates lag using offsets.

Without offsets, lag cannot be measured.

Problem 4: Recovery

Database lost all data.

Kafka still contains:

Offset 0
Offset 1
Offset 2
Offset 3
...
Offset 100000

Reset offset:

0

Consumer reads everything again.

Database rebuilt.

This is recovery through offset replay.

Problem 5: Multiple Consumers

Example:

Partition 0

Offset 0
Offset 1
Offset 2
Offset 3

Consumer Group stores offsets.

Group A -> Offset 3
Group B -> Offset 1

Each group tracks its own progress independentl