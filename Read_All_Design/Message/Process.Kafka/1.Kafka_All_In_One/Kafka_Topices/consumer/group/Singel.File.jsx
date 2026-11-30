In Apache Kafka, a consumer group means:

A group of consumers working together to read a topic.

Kafka uses consumer groups for:

load balancing
parallel processing
scalability




Simple Meaning
Consumer Group = Team of consumers

They share partitions.

Example

Topic:

orders

Partitions:

P0
P1
P2

Consumer Group:

groupId = order-group

Consumers:

Consumer-1
Consumer-2
Consumer-3

Kafka distributes partitions automatically.

Result

| Consumer   | Partition |
| ---------- | --------- |
| Consumer-1 | P0        |
| Consumer-2 | P1        |
| Consumer-3 | P2        |



Now processing happens in parallel.


