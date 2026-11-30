2️⃣ rebalance count

Measures:

How many times Kafka consumer group rebalanced
What Is Rebalance?

When:

consumer joins
consumer leaves
crash occurs
scaling changes

Kafka redistributes partitions.

Example

Consumer-1 handles partition 0

Consumer-2 handles partition 1

If Consumer-2 crashes:

Kafka rebalances

Partition reassigned.

Why Important?

| Problem            | Example       |
| ------------------ | ------------- |
| crashing consumers | instability   |
| heartbeat failures | network issue |
| scaling problems   | overload      |



Metric
export const kafkaRebalances =
    new client.Counter({
        name: 'kafka_rebalances_total',
        help: 'Kafka rebalance count'
    });
KafkaJS Example

Listen to rebalance events.

consumer.on(
   consumer.events.GROUP_JOIN,
   () => {
      kafkaRebalances.inc();
   }
);