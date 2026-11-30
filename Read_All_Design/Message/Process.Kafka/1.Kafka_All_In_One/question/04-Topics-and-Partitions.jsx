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



Messages are appended continuously like a log file.

This is why Kafka is called:

distributed commit log
Easy Interview Summary

Topic stores events/messages.
Partitions divide topic data.
Partitions improve scalability and parallel processing.
Retention keeps old data.
Compaction keeps latest key value.
Partition skew causes imbalance.
Kafka stores messages sequentially using offsets.




1️⃣ What is a Kafka Topic?

In Apache Kafka, topic means:

A category/channel where messages are stored.

Example:

orders
payments
logs
notifications

Producer sends data to topics.

Consumers read data from topics.

2️⃣ What is Partition?

Partition means:

A smaller section of a Kafka topic.

Example:

Topic: Orders

Partition-0
Partition-1
Partition-2

Kafka splits data into partitions 
for parallel processing.

3️⃣ Why Does Kafka Use Partitions?

Partitions help Kafka:

✔ process data faster
✔ scale horizontally
✔ allow parallel consumers
✔ handle huge traffic

Without partitions:

Only one consumer processes everything



4️⃣ How Partitions Improve Scalability?

Example:

3 partitions
3 consumers

Flow:

Consumer1 → Partition0
Consumer2 → Partition1
Consumer3 → Partition2

Now processing happens in parallel.

This increases throughput.

5️⃣ What is Partition Skew?

Partition skew means:

One partition receives too much data 
while others receive less.

Example:

Partition0 = 1M messages ❌
Partition1 = 10 messages
Partition2 = 20 messages

This creates imbalance and slow processing.

Usually caused by bad partition key selection.

6️⃣ What is Data Retention?

Retention means:

How long Kafka keeps messages.

Example:

Keep data for:
1 day
7 days
30 days

Even after consumers read data:

Kafka still stores messages

Useful for replay and recovery.

7️⃣ What is Log Compaction?

Log compaction means:

Kafka keeps only latest value for each key.

Example:

user1 → online
user1 → offline
user1 → busy

After compaction:

user1 → busy

Old values removed.

Useful for:

latest user state
cache rebuilding
profile updates


8️⃣ Can Multiple Consumers Read Same Partition?

Inside SAME consumer group:

❌ Only one consumer per partition

Example:

Partition0 → Consumer1

Different consumer groups:

✅ Yes

Example:

Group-A reads Partition0
Group-B also reads Partition0



9️⃣ What Happens If Partition Count Increases?

Benefits:

✔ more parallelism
✔ more scalability
✔ higher throughput

But:

✔ rebalancing occurs
✔ ordering may change
✔ more resource usage

Example:

Old:
2 partitions

New:
6 partitions

Now more consumers can work in parallel.

🔟 How Does Kafka Store Messages Inside Partition?

Kafka stores messages:

in sequential order

Example:

Offset0 → login
Offset1 → payment
Offset2 → order

Messages are appended continuously like a log file.

This is why Kafka is called:

distributed commit log
Easy Interview Summary

Topic stores events/messages.
Partitions divide topic data.
Partitions improve scalability and parallel processing.
Retention keeps old data.
Compaction keeps latest key value.
Partition skew causes imbalance.
Kafka stores messages sequentially using offsets.