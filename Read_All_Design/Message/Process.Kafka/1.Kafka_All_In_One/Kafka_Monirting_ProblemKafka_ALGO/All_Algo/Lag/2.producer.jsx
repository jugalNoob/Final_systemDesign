🚀 3️⃣ Lag Monitoring (VERY IMPORTANT)
🔥 What is Lag?
Lag = Latest Offset - Committed Offset
⚡ Option 1: KafkaJS Admin (Basic Monitoring)
// lag.monitor.js
import kafka from "../client/client.js";

const admin = kafka.admin();

async function monitorLag() {
  await admin.connect();

  const topic = "signUp_user";
  const groupId = "signup-email-group";

  const offsets = await admin.fetchOffsets({ groupId, topic });
  const topicOffsets = await admin.fetchTopicOffsets(topic);

  console.log("📊 LAG REPORT:");

  offsets.forEach((partitionOffset) => {
    const latest = topicOffsets.find(
      p => p.partition === partitionOffset.partition
    );

    const lag =
      Number(latest.high) - Number(partitionOffset.offset);

    console.log(
      `Partition ${partitionOffset.partition}: Lag = ${lag}`
    );
  });

  await admin.disconnect();
}

setInterval(monitorLag, 5000);


