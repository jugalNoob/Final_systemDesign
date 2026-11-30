Missing Advanced Topics

These are the next concepts I would add.

1. Log Segments

Kafka stores logs in segments.

orders-0

segment1.log
segment2.log
segment3.log

Very important for storage internals.

2. Retention Policy
7 days
30 days
90 days

How Kafka deletes old data.

3. Log Compaction
user1 -> A
user1 -> B
user1 -> C

Keep only latest value.

Used heavily in:

State stores
CDC
Configuration systems


4. Idempotent Producer

Prevents duplicates from producer retries.

Producer Retry
      |
No Duplicate Message

Very common interview topic.

5. Transactions

Kafka transactions provide:

Atomic Write

Used for:

Exactly Once Processing



6. Rebalancing Deep Dive

You have basic rebalance.

Add:

Eager Rebalance
Cooperative Rebalance
Sticky Assignment


7. Rack Awareness

Used in large clusters.

Data Center A
Data Center B
Data Center C

Kafka spreads replicas.

8. KRaft Mode

Most important modern Kafka topic.

Old:

Kafka + ZooKeeper

New:

Kafka + KRaft

ZooKeeper is being removed.

9. Kafka Streams

Not just Producer/Consumer.

Kafka
   |
Stream Processing

Examples:

Aggregation
Windowing
Joins
10. CDC (Change Data Capture)

Very common in companies.

Tools like:

Debezium

Flow:

PostgreSQL
    |
Debezium
    |
Kafka
11. Schema Evolution

You have Schema Registry.

Add:

Backward Compatibility
Forward Compatibility
Full Compatibility
12. MirrorMaker 2

Multi-region replication.

US Kafka
    |
MirrorMaker
    |
India Kafka