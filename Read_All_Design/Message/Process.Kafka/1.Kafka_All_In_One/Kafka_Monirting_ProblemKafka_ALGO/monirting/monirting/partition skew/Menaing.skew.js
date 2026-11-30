What is Partition Skew in Apache Kafka?

Partition skew means:

One partition receives too much traffic while other partitions receive very little traffic.

This creates:

❌ uneven load
❌ slow consumers
❌ high lag
❌ bottlenecks
Easy Example

Suppose:

Topic = payment
Partitions = 3

Traffic:

Partition0 → 10 messages
Partition1 → 15 messages
Partition2 → 500000 messages ❌

Now:

Partition2 overloaded

This is called:

Partition Skew
ASCII Design
                 Topic: payment


Partition0  ███
Partition1  ████
Partition2  ███████████████████████ ❌


::: ----:::

Why Partition Skew Happens

Usually because of bad partition key.

Example:

key = "india"

All Indian users go to SAME partition.



:::::::::::--------------:::

Example Problem
producer.send({
  topic: "payment",
  messages: [
    {
      key: "user123",
      value: "payment event"
    }
  ]
})

Kafka hashes key:

user123 → Partition2

If same key repeats millions of times:

Partition2 overloaded ❌




Real Problems Caused
✔ consumer lag
✔ slow processing
✔ broker CPU high
✔ memory pressure
✔ uneven throughput
✔ delayed events


Monitoring Partition Skew

Companies monitor:

messages per partition

Example Monitoring Data
Partition0 → 1k msg/sec
Partition1 → 900 msg/sec
Partition2 → 120k msg/sec ❌

Clearly skewed.

Simple Monitoring Code (KafkaJS)

Using KafkaJS

Producer Monitoring Example
import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "monitor-app",
  brokers: ["localhost:9092"]
});

const admin = kafka.admin();

async function checkPartitionOffsets() {

  await admin.connect();

  const offsets = await admin.fetchTopicOffsets("payment");

  console.log(offsets);

  await admin.disconnect();
}

checkPartitionOffsets();
Example Output
[
  { partition: 0, offset: '1000' },
  { partition: 1, offset: '1200' },
  { partition: 2, offset: '900000' } ❌
]

Meaning:

Partition2 overloaded
Better Monitoring Logic
offsets.forEach((p) => {

  console.log(
    `Partition ${p.partition} -> Offset ${p.offset}`
  );

});
Real Monitoring Meaning

Large offset difference means:

possible partition skew
Consumer Lag + Skew

Often skew creates:

high lag in one partition

Example:

Partition0 lag → 0
Partition1 lag → 5
Partition2 lag → 500000 ❌
How Companies Fix Partition Skew


1️⃣ Better Partition Keys

Bad:

key = country

Good:

key = userId

More evenly distributed.

2️⃣ Increase Partitions

Example:

3 partitions → 12 partitions

More parallelism.

3️⃣ More Consumers


More consumers process partitions faster

4️⃣ Random Partitioning

Sometimes avoid keys entirely:

producer.send({
  topic: "payment",
  messages: [
    {
      value: "event"
    }
  ]
});

Kafka distributes automatically.

Real Production Monitoring

Companies monitor:

✔ partition traffic
✔ consumer lag
✔ broker CPU
✔ throughput
✔ rebalance count
✔ skew percentage

using tools like:

Prometheus
Grafana
Confluent Control Center
Easy Interview Answer

Partition skew happens when one Kafka partition receives much more traffic than others.
This causes uneven load, consumer lag, and bottlenecks.
Companies monitor partition offsets, throughput, and lag to detect skew.
It is usually fixed by choosing better partition keys, increasing partitions, or adding more consumers.