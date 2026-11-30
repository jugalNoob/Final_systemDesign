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




1️⃣ What is a Kafka Producer?

In Apache Kafka, producer means:

A service/application that sends messages to Kafka.

Example:

Node.js App → Kafka

Real examples:

order service
payment service
logging service
notification service

Producer creates events and sends them to Kafka topics.

2️⃣ How Does Producer Send Messages?

Flow:

Producer
   ↓
Kafka Broker
   ↓
Topic
   ↓
Partition

Example:

producer.send({
  topic: "orders",
  messages: [
    { value: "new order" }
  ]
})

Producer sends event data to Kafka broker.

3️⃣ What is ACK (Acknowledgment)?

ACK means:

Broker sends confirmation back to producer.

Example:

Producer → Broker
Broker → "Message received" ✅

ACK helps ensure message safety.

4️⃣ Difference Between acks=0, acks=1, acks=all


| ACK | Meaning              | Speed   | Safety |
| --- | -------------------- | ------- | ------ |
| 0   | No confirmation      | Fastest | Unsafe |
| 1   | Leader confirms      | Medium  | Good   |
| all | All replicas confirm | Slower  | Safest |


acks=0
Producer sends and leaves immediately

No waiting.

Possible data loss.

acks=1

Leader broker stores message and confirms.

Leader → ACK

Most commonly used.

acks=all

All replicas confirm before ACK.

Leader + Followers confirm

Safest mode.

5️⃣ What is Batching in Kafka?

Batching means:

Producer sends many messages together in one request.

Instead of:

1 request per message

Kafka does:

100 messages in 1 request


6️⃣ Why Does Kafka Use Batching?

Batching improves:

✔ speed
✔ throughput
✔ network efficiency
✔ performance

Less network calls = faster system.



7️⃣ What is Retry in Producer?

Retry means:

Producer tries again if message sending fails.

Example:

Send failed ❌
Retry again 🔁

Useful during:

temporary network issue
broker restart
timeout

8️⃣ What Happens If Broker Is Down?

Kafka uses:

✔ replication
✔ leader election
✔ retries

Flow:

Leader broker crashes ❌
Follower becomes new leader ✅
Producer retries
System continues

This provides fault tolerance.

9️⃣ What is Idempotent Producer?

Idempotent producer means:

Kafka prevents duplicate messages during retries.

Without idempotency:

Retry may create duplicates

With idempotency:

Kafka stores only one copy

Very important for:

payments
banking
orders

🔟 How Does Producer Choose Partition?

Producer chooses partition using:

Method	Meaning


Key-based	Same key → same partition

Round-robin	Random balanced distribution

Key-Based Example

key: "user123"

Same user data always goes to same partition.

Useful for:

ordering
consistency
Round Robin Example
Message1 → Partition0
Message2 → Partition1
Message3 → Partition2

Helps balance load.

Easy Interview Summary

Producer sends messages to Kafka topics.
ACK confirms message delivery.
Batching improves speed.
Retries handle failures.
Idempotent producer prevents duplicates.
Partitioning helps Kafka scale horizontally