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



Easy Interview Summary

Consumer reads Kafka messages.
Consumer groups improve scalability.
Rebalancing redistributes partitions.
Lag shows consumer delay.
Offset commit tracks progress.
Manual commit is safer than auto commit.
After crash, consumer resumes from last committed offset.





1️⃣ What is a Kafka Consumer?

In Apache Kafka, consumer means:

An application/service that reads messages from Kafka.

Example:

Kafka → Consumer → Database

Consumers process events like:

orders
payments
notifications
localStorage



2️⃣ What is Consumer Group?

Consumer group means:

Multiple consumers working together.

Example:

Group-A

Consumer1
Consumer2
Consumer3

Kafka divides partitions among consumers.

3️⃣ Why Use Consumer Groups?

Consumer groups help:

✔ parallel processing
✔ faster consumption
✔ scalability
✔ load balancing

Example:

3 consumers process data together

Instead of one slow consumer.

4️⃣ What is Rebalancing?

Rebalancing means:

Kafka redistributes partitions among consumers.

Happens when:

✔ new consumer joins
✔ consumer crashes
✔ consumer leaves


5️⃣ What Happens During Rebalance?

Example:

Before:

Consumer1 → Partition0
Consumer2 → Partition1

New consumer joins:

Consumer1 → Partition0
Consumer2 → Partition1
Consumer3 → Partition2

Kafka reassigns partitions automatically.

6️⃣ What is Consumer Lag?

Lag means:

Difference between latest Kafka message
 and consumer processed message.

Example:

Latest offset = 1000
Consumer offset = 900

Lag = 100

Large lag means consumer is slow.

7️⃣ What is Offset Commit?

Offset commit means:

Consumer saves its current reading position.

Example:

Processed until offset 500

Kafka stores:

Committed offset = 500

Used for recovery after crash.

8️⃣ Difference Between Auto Commit and Manual Commit



Type	Meaning
Auto Commit	Kafka commits offsets automatically
Manual Commit	Developer controls offset commit
Auto Commit

Easy but less control.

Kafka commits automatically

Possible message loss if processing fails.

Manual Commit

More reliable.

Commit only after successful processing

Used in production systems.

9️⃣ What Happens If Consumer Crashes?

Kafka remembers last committed offset.

Example:

Last committed offset = 700

After restart:

Consumer resumes from 701

This prevents reading from beginning again.

🔟 How Consumer Resumes Reading?

Flow:

Consumer reads messages
        ↓
Offset committed
        ↓
Consumer crashes
        ↓
Consumer restarts
        ↓
Kafka gives last committed offset
        ↓
Resume from next offset

This makes Kafka reliable.

Easy Interview Summary

Consumer reads Kafka messages.
Consumer groups improve scalability.
Rebalancing redistributes partitions.
Lag shows consumer delay.
Offset commit tracks progress.
Manual commit is safer than auto commit.
After crash, consumer resumes from last committed offset.