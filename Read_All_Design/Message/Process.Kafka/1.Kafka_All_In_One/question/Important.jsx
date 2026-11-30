Kafka Interview Questions (Easy English)

Using Apache Kafka concepts from your folder structure.

01-Fundamentals
Basic Questions
What is Kafka?
Why do companies use Kafka?
What problem does Kafka solve?
What is an event in Kafka?
What is a distributed system?
What is an async system?
What is event-driven architecture?
Difference between queue and streaming?
Why is Kafka fast?
Where is Kafka used in real life?
02-Producer
Producer Questions
What is a Kafka producer?
How does producer send messages?
What is acknowledgment (ACK)?
Difference between acks=0, acks=1, acks=all?
What is batching in Kafka?
Why does Kafka use batching?
What is retry in producer?
What happens if broker is down?
What is idempotent producer?
How does producer choose partition?
03-Broker-and-Cluster
Broker Questions
What is a Kafka broker?
What is Kafka cluster?
Why use multiple brokers?
What is leader broker?
What is follower broker?
What is replication?
Why is replication important?
What is ISR?
What happens if leader broker crashes?
What is controller broker?
04-Topics-and-Partitions
Partition Questions
What is a Kafka topic?
What is partition?
Why does Kafka use partitions?
How partitions improve scalability?
What is partition skew?
What is data retention?
What is log compaction?
Can multiple consumers read same partition?
What happens if partition count increases?
How does Kafka store messages inside partition?
05-Consumer
Consumer Questions
What is Kafka consumer?
What is consumer group?
Why use consumer groups?
What is rebalancing?
What happens during rebalance?
What is consumer lag?
What is offset commit?
Difference between auto commit and manual commit?
What happens if consumer crashes?
How consumer resumes reading?
06-Delivery Guarantees
Reliability Questions
What is at-most-once delivery?
What is at-least-once delivery?
What is exactly-once delivery?
Which delivery guarantee is safest?
Which delivery guarantee is fastest?
What causes duplicate messages?
How Kafka prevents data loss?
Difference between reliability and performance?
When to use exactly-once?
Real-world example of at-least-once?
07-Offsets
Offset Questions
What is offset in Kafka?
Why are offsets important?
How Kafka tracks consumer progress?
What is offset commit?
What is replay in Kafka?
What is recovery in Kafka?
What happens after consumer crash?
How consumer resumes from last offset?
Can Kafka re-read old messages?
Why offsets make Kafka reliable?
08-Monitoring-and-Metrics
Monitoring Questions
What is throughput?
What is consumer lag?
How to monitor Kafka consumers?
What is retry count?
What is failed message count?
What is rebalance count?
Why is partition skew dangerous?
How to identify slow consumers?
Which metrics are most important?
Why monitoring is important in production?
09-Schema Registry
Schema Questions
What is schema registry?
Why schema validation is important?
What is Avro schema?
What is JSON schema?
Why producers and consumers need same schema?
What is schema compatibility?
What happens if schema changes?
Why schema registry is used in microservices?
What is backward compatibility?
Real-world example of schema registry?
10-Architecture-and-System-Design
System Design Questions
How Kafka handles high throughput?
Why Kafka is good for microservices?
What is retry queue?
What is dead letter queue?
Difference between Kafka and BullMQ?
Difference between Kafka and RabbitMQ?
When should we use Kafka?
How Kafka handles millions of messages?
How to design scalable event system?
Real production use case of Kafka?
11-Projects
Project-Based Questions
Explain your Kafka project architecture.
Why did you choose Kafka?
How producer and consumer communicate?
How did you handle retries?
How did you monitor lag?
How did you prevent duplicate processing?
Which ACK setting did you use?
How many partitions did you use and why?
How did you scale consumers?
What challenges did you face in project?
12-Advanced System Design
Advanced Questions
How Kafka achieves fault tolerance?
How Kafka scales horizontally?
What happens during broker failure?
How ISR works internally?
What happens during network partition?
How Kafka guarantees durability?
Difference between Kafka and traditional queue?
Why Kafka is called distributed log system?
How Kafka handles backpressure?
How would you design Uber-like event system using Kafka?
Very Important Interview Questions

These are asked frequently:

✔ What is offset?
✔ What is consumer group?
✔ What is partition?
✔ What is replication?
✔ What is ISR?
✔ What is ACK?
✔ What is lag?
✔ What is replay?
✔ Difference between at-least-once and exactly-once?
✔ What happens if broker crashes?

These are core distributed-system questions in Apache Kafka.






1️⃣ What is Offset?

In Apache Kafka, offset is:

The position number of a message inside a partition.

Example:

Offset 0 → Login
Offset 1 → Payment
Offset 2 → Order

Offsets help Kafka:

track consumer progress
replay old messages
resume after crash
2️⃣ What is Consumer Group?

Consumer group means:

Multiple consumers working together to read messages.

Example:

Consumer Group:
C1
C2
C3

Kafka distributes partitions among consumers.

Benefits:

parallel processing
scalability
faster consumption
3️⃣ What is Partition?

Partition is:

A smaller section of a Kafka topic.

Example:

Topic: Orders

Partition-0
Partition-1
Partition-2

Partitions help Kafka:

scale horizontally
process data faster
allow multiple consumers
4️⃣ What is Replication?

Replication means:

Kafka keeps multiple copies of data across brokers.

Example:

Broker1 → Leader
Broker2 → Replica
Broker3 → Replica

Benefits:

fault tolerance
data safety
recovery after crash
5️⃣ What is ISR?

ISR means:

In-Sync Replicas

These are replicas fully updated with leader data.

Example:

Leader → offset 100
Follower1 → offset 100 ✅
Follower2 → offset 99 ❌

Only synced replicas are part of ISR.

ISR helps Kafka maintain durability and reliability.

6️⃣ What is ACK?

ACK means:

Acknowledgment

Broker sends confirmation to producer after receiving message.

Types:

ACK	Meaning
0	No confirmation
1	Leader confirms
all	All replicas confirm

Example:

Producer → Broker → ACK returned


7️⃣ What is Lag?

Lag means:

Difference between latest offset and consumer offset.

Example:

Latest offset = 1000
Consumer offset = 900

Lag = 100

Large lag means:

consumer is slow
messages are building up


8️⃣ What is Replay?

Replay means:

Reading old Kafka messages again.

Example:

Read again from offset 0

Replay is useful for:

recovery
rebuilding cache
fixing bugs
analytics

9️⃣ Difference Between At-Least-Once and Exactly-Once


| Feature          | At-Least-Once | Exactly-Once    |
| ---------------- | ------------- | --------------- |
| Message Delivery | May duplicate | No duplicates   |
| Data Loss        | No            | No              |
| Complexity       | Simple        | Advanced        |
| Speed            | Faster        | Slightly slower |


At-Least-Once

Message can come multiple times.

Possible duplicate messages
Exactly-Once

Message processed only one time.

No duplicates
No data loss

Used in:

banking
payments
financial systems


🔟 What Happens If Broker Crashes?

Kafka handles crash using:

replication
ISR
leader election

Example:

Broker1 = Leader ❌ crashes

Broker2 = New Leader ✅

Consumers continue working.

Benefits:

✔ no downtime
✔ fault tolerance
✔ high availability

This is why Apache Kafka is powerful for distributed systems.
