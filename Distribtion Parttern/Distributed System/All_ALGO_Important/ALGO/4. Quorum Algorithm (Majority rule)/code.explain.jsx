8. Quorum Write Pattern


⚙️ 8. Quorum Write Pattern
📌 Used in:
MongoDB
Cassandra
Kafka ISR
✅ Node.js Pattern
async function writeToReplicas(replicas, data) {
  let success = 0;
  const required = Math.floor(replicas.length / 2) + 1;

  await Promise.all(
    replicas.map(async (replica) => {
      try {
        await replica.write(data);
        success++;
      } catch {}
    })
  );

  return success >= required;
}