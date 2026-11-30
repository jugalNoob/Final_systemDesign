5️⃣ partition skew

Very important distributed systems concept.

Measures:

Uneven partition traffic
Example

Topic has:

3 partitions#


| Partition | Messages |
| --------- | -------- |
| P0        | 10       |
| P1        | 20       |
| P2        | 90000    |



Problem:

Partition 2 overloaded

One consumer becomes bottleneck.

Why Happens?

Bad partition key.

Example:

key = country

If 95% traffic from India:

One partition gets overloaded
Monitoring Partition Skew

Metric:

export const partitionMessages =
    new client.Counter({
        name: 'kafka_partition_messages_total',
        help: 'Messages per partition',
        labelNames: ['partition']
    });
Usage
partitionMessages
   .labels(partition.toString())
   .inc();
Grafana Detects Skew

Dashboard shows:

Partition 0 → 1k messages
Partition 1 → 2k messages
Partition 2 → 90k messages

Clearly imbalanced.