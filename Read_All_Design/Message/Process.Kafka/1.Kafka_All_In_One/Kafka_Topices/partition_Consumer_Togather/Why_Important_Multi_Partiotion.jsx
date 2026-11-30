Easy formula
Total Partitions = 5
Consumers = 3

5 ÷ 3 = 1
Remainder = 2

Distribution:
Consumer A → 2 partitions
Consumer B → 2 partitions
Consumer C → 1 partition

This is why you commonly see:

Consumer A → P0, P1
Consumer B → P2, P3
Consumer C → P4

The exact partition numbers can change, but the balanced distribution is the main goal.


Kafka does NOT decide based on partition numbers. It decides to balance the workload among consumers.

Let's understand with an example.

Example

Suppose your topic has 5 partitions.

P0
P1
P2
P3
P4

There are 3 consumers in the same consumer group.

Consumer A
Consumer B
Consumer C

Kafka has 5 partitions to distribute.

5 partitions
3 consumers

Each consumer should get about:

5 ÷ 3 = 1 partition each
Remaining = 2 partitions

The two extra partitions are given to two of the consumers.

One possible assignment is:

Consumer A → P0 P1
Consumer B → P2 P3
Consumer C → P4
Why not this?
Consumer A → P0 P1 P2

Consumer B → P3

Consumer C → P4

This is possible, but it is not balanced.

Workload:

Consumer A = 3 partitions

Consumer B = 1 partition

Consumer C = 1 partition

Consumer A would do much more work than the others.

Kafka tries to balance partition ownership, so it prefers something like:

Consumer A = 2 partitions

Consumer B = 2 partitions

Consumer C = 1 partition
Does Consumer A always get P0 and P1?

No.

Kafka uses a partition assignment strategy.

Depending on the strategy, Consumer A could receive:

P0 P1

or

P1 P4

or

P2 P3

There is no rule that Consumer A must always own partitions 0 and 1.

Can Consumer A read P0, P1, and P2?

Yes, if Kafka assigns them.

Example:

Consumer A
P0
P1
P2

Consumer B
P3

Consumer C
P4

This is technically valid.

However, Kafka usually avoids this because it creates an unbalanced load.

Real Interview Answer

Question: Why doesn't Consumer A read partitions P0, P1, and P2?

Answer:

Because Kafka tries to distribute partitions as evenly as possible across consumers in the same consumer group. Giving one consumer three partitions while the others have only one each would create an uneven workload, so Kafka's partition assignment strategy generally assigns partitions more evenly, such as 2–2–1 for 5 partitions and 3 consumers.

Easy formula
Total Partitions = 5
Consumers = 3

5 ÷ 3 = 1
Remainder = 2

Distribution:
Consumer A → 2 partitions
Consumer B → 2 partitions
Consumer C → 1 partition

This is why you commonly see:

Consumer A → P0, P1
Consumer B → P2, P3
Consumer C → P4

The exact partition numbers can change, but the balanced distribution is the main goal.