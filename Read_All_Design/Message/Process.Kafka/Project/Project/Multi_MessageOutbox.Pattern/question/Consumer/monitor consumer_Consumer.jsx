Monitoring consumer lag is one of the most important Kafka skills. I’ll show you simple → advanced → production level so you can use it in real projects.

🧠 What is Consumer Lag?

Lag = messages produced − messages consumed


📦 Example
Producer sent: 100 messages

Consumer processed: 80 messages

Lag = 20

👉 20 messages are still waiting

✅ Method 1: Kafka CLI (easiest)
Run this command:
kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 \
  --describe \
  --group signup-group


📊 Output looks like:

TOPIC          PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG
signUp_user    0          80              100             20



| Field          | Meaning           |
| -------------- | ----------------- |
| CURRENT-OFFSET | where consumer is |
| LOG-END-OFFSET | latest message    |
| LAG            | difference        |



✅ Method 2: Programmatically (KafkaJS)

You can check lag in Node.js:

const admin = kafka.admin();
await admin.connect();

const offsets = await admin.fetchOffsets({
  groupId: "signup-group",
  topic: "signUp_user",
});

console.log(offsets);

await admin.disconnect();

🧠 Output example
[
  { partition: 0, offset: "80" },
  { partition: 1, offset: "50" }
]


👉 You compare with latest offsets

🔥 Method 3: Calculate lag manually

const latestOffsets = await admin.fetchTopicOffsets("signUp_user");

latestOffsets.forEach((partition) => {
  const consumerOffset = offsets.find(o => o.partition === partition.partition);

  const lag = partition.offset - consumerOffset.offset;

  console.log(`Partition ${partition.partition} Lag: ${lag}`);
});

🚀 Method 4: Real production monitoring (IMPORTANT)



Companies use tools like:

🔹 Prometheus + Grafana

real-time lag graphs 📈

alerts if lag increases



🔹 Kafka UI tools

Popular ones:

Kafka UI (open source)

Conduktor

AKHQ




📊 What you see

lag per partition

lag per consumer group

spikes (traffic issues)


⚠️ When lag is dangerous

| Lag    | Meaning     |
| ------ | ----------- |
| 0–100  | normal      |
| 1000+  | warning ⚠️  |
| 10000+ | critical 🚨 |


🧠 What to do if lag increases


add more consumers ✅

increase partitions ✅

optimize processing ✅

use batch processing ✅


💡 One-line definition

Consumer lag is the difference between the latest message in Kafka and the last message processed by the consumer.

🔥 Interview answer

Consumer lag is monitored using Kafka consumer group offsets and log end offsets via CLI, KafkaJS admin APIs, or monitoring tools like Prometheus and Grafana.