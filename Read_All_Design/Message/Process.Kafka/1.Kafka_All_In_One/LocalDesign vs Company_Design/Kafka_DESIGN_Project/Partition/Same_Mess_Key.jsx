Yes, it is possible. It depends on how the producer chooses the partition.

Example: Topic has 2 partitions
Topic: orders

Partition 0
------------
Offset 0
Offset 1
Offset 2

Partition 1
------------
Offset 0
Offset 1

Now suppose the producer sends two messages.

Case 1: Both messages go to the same partition ✅
Message 1 → "Order A"
Message 2 → "Order B"

Kafka stores them like this:

Partition 0

Offset 0 → Order A
Offset 1 → Order B

Partition 1

(empty)

This happens if:

Both messages have the same key (e.g., customerId = 123), or
The producer explicitly chooses Partition 0.
Case 2: Messages go to different partitions
Partition 0

Offset 0 → Order A

Partition 1

Offset 0 → Order B

This happens if:

The messages have different keys, or
The producer uses Kafka's partitioning strategy that distributes messages across partitions.
Same key example
await producer.send({
  topic: "orders",
  messages: [
    { key: "user123", value: "Order A" },
    { key: "user123", value: "Order B" }
  ]
});

Both messages have the same key (user123), so Kafka hashes the key and sends both messages to the same partition, preserving their order.

Partition 0

Offset 0 → Order A
Offset 1 → Order B
Summary
✅ Yes, multiple messages can be stored in the same partition.
✅ Every message in that partition gets the next offset (0, 1, 2, ...).
✅ Kafka guarantees the order of messages within a partition.