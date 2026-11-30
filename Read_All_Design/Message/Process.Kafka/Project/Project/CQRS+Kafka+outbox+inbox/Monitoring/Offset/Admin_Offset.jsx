Yes. You can create a simple lag monitor using KafkaJS Admin API.

Formula
Consumer Lag = Latest Offset - Committed Offset

Example:

Latest Offset = 100
Committed Offset = 95

Lag = 5
KafkaJS Lag Monitor
const { Kafka } = require('kafkajs');

const kafka = new Kafka({
  clientId: 'lag-monitor',
  brokers: ['localhost:9092']
});

async function monitorLag() {
  const admin = kafka.admin();

  try {
    await admin.connect();

    const topic = 'signUp_user';
    const groupId = 'signup-group';

    // Latest offsets from broker
    const latestOffsets = await admin.fetchTopicOffsets(topic);

    // Consumer group committed offsets
    const committedOffsets = await admin.fetchOffsets({
      groupId,
      topic
    });

    console.log('\n===== LAG REPORT =====');

    latestOffsets.forEach(latest => {
      const committed = committedOffsets.find(
        c => c.partition === latest.partition
      );

      const latestOffset = Number(latest.offset);
      const committedOffset = Number(committed.offset);

      const lag = latestOffset - committedOffset;

      console.log({
        partition: latest.partition,
        latestOffset,
        committedOffset,
        lag
      });
    });

  } catch (err) {
    console.error(err);
  } finally {
    await admin.disconnect();
  }
}

// Run every 10 seconds
setInterval(monitorLag, 10000);
Output
{
  partition: 0,
  latestOffset: 500,
  committedOffset: 495,
  lag: 5
}

{
  partition: 1,
  latestOffset: 800,
  committedOffset: 800,
  lag: 0
}

Meaning:

Partition 0 -> Consumer is 5 messages behind
Partition 1 -> Fully caught up
Better Monitoring

Add alerts:

if (lag > 100) {
  console.log(
    `⚠️ High lag on partition ${latest.partition}: ${lag}`
  );
}
Production Metrics I Usually Log
console.log({
  topic,
  partition,
  latestOffset,
  committedOffset,
  lag,
  timestamp: new Date()
});

This lets you track:

✓ Current Offset
✓ Latest Offset
✓ Consumer Lag
✓ Partition Health
✓ Backlog Growth

Kafka's Admin API provides both committed offsets and topic end offsets, allowing lag to be calculated programmatically.

Interview Answer

I monitor consumer lag by fetching the latest broker offsets and the consumer group's committed offsets through Kafka Admin APIs. Lag is calculated as latestOffset - committedOffset for each partition. If lag keeps increasing, it indicates consumers are processing messages slower than producers are generating them.