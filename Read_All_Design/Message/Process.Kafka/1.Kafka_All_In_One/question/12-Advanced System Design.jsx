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





1️⃣ How Kafka Achieves Fault Tolerance?

In Apache Kafka, fault tolerance means:

System continues working even if servers fail.

Kafka achieves this using:

✔ replication
✔ leader-follower system
✔ ISR
✔ broker failover

Example:

Broker1 crashes ❌
Broker2 becomes new leader ✅

System still works.

2️⃣ How Kafka Scales Horizontally?

Horizontal scaling means:

Adding more servers/brokers.

Example:

Old:
2 brokers

New:
5 brokers

Kafka distributes:

✔ partitions
✔ traffic
✔ consumers

across many brokers.

This increases throughput.

3️⃣ What Happens During Broker Failure?

Example:

Broker1 = Leader ❌ crashes

Kafka flow:

Follower replica selected as new leader
Producer reconnects
Consumers continue reading

This happens automatically.

4️⃣ How ISR Works Internally?

ISR means:

In-Sync Replicas

These are replicas fully synced with leader.

Example:

Leader offset = 100
Follower1 = 100 ✅
Follower2 = 98 ❌

Only synced replicas join ISR.

If leader crashes:

Kafka chooses new leader from ISR

This protects data safety.

5️⃣ What Happens During Network Partition?

Network partition means:

Some brokers cannot communicate.

Example:

Broker1 disconnected from cluster

Kafka prevents unsafe leaders using:

✔ ISR
✔ controller broker
✔ leader election rules

This helps avoid data corruption.

6️⃣ How Kafka Guarantees Durability?

Durability means:

Data remains safe even after failures.

Kafka uses:

✔ replication
✔ ACKs
✔ disk storage
✔ ISR

Example:

acks=all
Replication factor=3

Data stored on multiple brokers.

7️⃣ Difference Between Kafka and Traditional Queue


| Kafka                 | Traditional Queue              |
| --------------------- | ------------------------------ |
| Messages retained     | Messages removed after reading |
| Replay supported      | Replay limited                 |
| Distributed streaming | Simple task queue              |
| High throughput       | Lower scalability              |



Kafka

Best for:

event streaming
analytics
real-time systems
Traditional Queue

Best for:

background jobs
simple tasks
8️⃣ Why Kafka Is Called Distributed Log System?

Kafka stores messages:

in sequential append-only logs

Example:

Offset0 → login
Offset1 → payment
Offset2 → order

Distributed because:

data spread across many brokers

So Kafka becomes:

distributed commit log
9️⃣ How Kafka Handles Backpressure?

Backpressure means:

Producers send data faster than consumers can process.

Kafka handles this using:

✔ partitions
✔ batching
✔ consumer scaling
✔ retention

Example:

Consumers slow
Kafka stores messages temporarily
Consumers process later

This prevents data loss.

🔟 How Would You Design Uber-Like Event System Using Kafka?

Simple architecture:

Ride Service
Payment Service
Location Service
Notification Service
Driver Service
        ↓
        Kafka
        ↓
Analytics
Monitoring

Example flow:

User books ride
        ↓
Ride event sent to Kafka
        ↓
Payment service processes payment
Notification service sends SMS
Driver service assigns driver
Analytics tracks rides

Benefits:

✔ scalable
✔ fault tolerant
✔ real-time
✔ async communication

This is how large distributed systems are built using Apache Kafka.