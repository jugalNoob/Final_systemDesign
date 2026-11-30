Excellent question. This is one of the most common Kafka interview scenarios.

Initial Setup
                 Kafka Cluster

+----------------+----------------+----------------+
|    Broker-1    |    Broker-2    |    Broker-3    |
|                |                |                |
| P0 (Leader)    | P1 (Leader)    | P2 (Leader)    |
| P1 (Follower)  | P0 (Follower)  | P0 (Follower)  |
| P2 (Follower)  | P2 (Follower)  | P1 (Follower)  |
+----------------+----------------+----------------+

Consumer Group

Consumer-1 → P0
Consumer-2 → P1
Consumer-3 → P2

Everything is working normally.

What happens if Consumer-1 fails?

Suppose Consumer-1 crashes.

Consumer-1 ❌ (Down)

Consumer-2 → P1

Consumer-3 → P2

Now Partition-0 has no consumer.

Kafka detects that a consumer has left the consumer group.

Kafka performs a Rebalance

Kafka redistributes the partitions among the remaining consumers.

One possible assignment is:

Consumer-2
   P0
   P1

Consumer-3
   P2

Or Kafka may assign it like this:

Consumer-2
   P1

Consumer-3
   P0
   P2

The exact assignment depends on the partition assignment strategy (Range, Round Robin, Sticky, Cooperative Sticky).

Does Kafka create a new consumer automatically?

No.

Kafka does not create new consumers.

It only reassigns partitions to the consumers that are still running.

Does any data get lost?

Usually no.

If offsets have been committed:

Consumer-1 processed messages up to Offset 150.

After rebalance:

Consumer-2 receives P0.

Consumer-2 starts reading from the last committed offset (150) instead of starting from the beginning.

Visual Flow
Before Failure

Consumer-1 → P0
Consumer-2 → P1
Consumer-3 → P2


Consumer-1 crashes ❌


Kafka detects failure


Rebalance


Consumer-2 → P0, P1
Consumer-3 → P2
What if Consumer-1 comes back?

When Consumer-1 starts again and joins the same consumer group:

Consumer-1 joins

Kafka performs another rebalance.

A possible assignment becomes:

Consumer-1 → P0

Consumer-2 → P1

Consumer-3 → P2

or another balanced distribution.

Important Difference

Don't confuse consumer failure with broker failure.

Consumer fails: Kafka redistributes partitions among the remaining consumers. Brokers and leaders do not change.
Broker fails: Kafka elects a new leader for the affected partitions from the follower replicas, and consumers automatically start reading from the new leader.
Interview Answer

Question: What happens if one consumer fails in a consumer group?

Answer:

Kafka detects that the consumer has left the group (for example, it stops sending heartbeats).
Kafka triggers a rebalance.
The failed consumer's partitions are reassigned to the remaining consumers.
Consumption resumes from the last committed offset, so processing continues without restarting from the beginning (assuming offsets are committed correctly).