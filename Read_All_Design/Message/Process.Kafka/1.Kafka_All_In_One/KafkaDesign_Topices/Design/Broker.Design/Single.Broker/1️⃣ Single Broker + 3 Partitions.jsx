1️⃣ Single Broker + 3 Partitions

Using Apache Kafka

Configuration:

Topic = payment
Brokers = 1
Partitions = 3
Replication Factor = 1
Architecture
                Kafka Cluster

              ┌──────────────┐
              │   Broker1    │
              └──────┬───────┘
                     │
     ┌───────────────┼───────────────┐
     ▼               ▼               ▼

 Partition0      Partition1      Partition2
 Leader          Leader          Leader
 Only Copy       Only Copy       Only Copy
Important Meaning

Because only ONE broker exists:

❌ No replicas possible

All partitions exist only inside Broker1.

Message Flow
Producer
    │
    ▼
Broker1
    │
    ├──► Partition0
    ├──► Partition1
    └──► Partition2
Problem

If Broker1 crashes:

❌ ALL partitions lost
❌ ALL messages unavailable
❌ System down
Usage

Good only for:

✔ local development
✔ learning
✔ testing

Not safe for production.