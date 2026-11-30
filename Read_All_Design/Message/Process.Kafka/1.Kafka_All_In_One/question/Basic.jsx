Basic Apache Kafka Interview Questions
1. What is Kafka?

Kafka is a distributed event streaming platform used for:

real-time data streaming
messaging
log processing
event-driven systems

2. What is Producer?

Producer sends messages/events to Kafka topics.

Producer → Kafka

3. What is Consumer?

Consumer reads messages from Kafka topics.

Kafka → Consumer

4. What is Broker?

Broker is a Kafka server that stores and manages messages.

5. What is Kafka Cluster?

Group of Kafka brokers working together.

Example:

Broker-1
Broker-2
Broker-3

6. What is Topic?

Topic is a category/channel where messages are stored.

Example:

orders
payments
emails


7. What is Partition?

Partition splits topic into smaller parts for parallel processing.

Example:

orders-topic

P0
P1
P2

8. Why Partitions Important?

Partitions provide:

scalability

parallelism

higher throughput

Parallel Consumer Formula

Max Active Consumers=Partitions

9. What is Offset?

Offset is message position inside partition.

Example:

Offset	Message

0	order1
1	order2
2	order3

10. What is Consumer Group?

Group of consumers working together.

Kafka distributes partitions among them.

11. What happens if one consumer and 3 partitions?

One consumer handles all partitions.

Example:

Consumer	Partitions
C1	P0, P1, P2
12. What happens if 3 consumers and 3 partitions?

Each consumer gets one partition.

Consumer	Partition
C1	P0
C2	P1
C3	P2
13. What happens if consumers > partitions?

Extra consumers stay idle.

Example:

3 partitions
5 consumers

Only 3 active consumers.

14. What is Replication?

Kafka copies partition data to other brokers for backup.

15. What is Leader Partition?

Main partition handling reads/writes.

16. What is Replica?

Backup copy of partition.

17. What is Retention?

How long Kafka stores messages.

Example:

1 day
7 days
18. What is Event?

Message/data sent through Kafka.

Example:

{
  "event": "order_created"
}
19. Difference Between Kafka and RabbitMQ?



| Kafka           | RabbitMQ                     |
| --------------- | ---------------------------- |
| Event streaming | Traditional queue            |
| High throughput | Complex routing              |
| Message replay  | Usually delete after consume |
| Distributed log | Queue system                 |



20. Difference Between Kafka and Redis Pub/Sub?


| Kafka          | Redis Pub/Sub  |
| -------------- | -------------- |
| Persistent     | Non-persistent |
| Replay support | No replay      |
| Offsets        | No offsets     |
| Durable        | Temporary      |





21. Why Kafka Fast?

Because Kafka:

writes sequentially to disk
uses partitions
batches messages
uses zero-copy optimization
22. What is Idempotent Producer?

Prevents duplicate messages during retries.

23. What is Serialization?

Converting object into bytes/string before sending.

Example:

JSON.stringify(data)
24. What is Rebalancing?

Kafka redistributes partitions when:

consumer joins
consumer leaves
broker fails


25. What is Scaling in Kafka?

Scaling done using:

more partitions
more brokers
more consumers
Simple Kafka Flow
Producer
   ↓
Broker
   ↓
Topic Partition
   ↓
Consumer Group
Very Important Final Line
Producer sends data
Broker stores data
Consumer reads data
Offset tracks position
Partitions provide parallelism
Consumer groups provide scaling