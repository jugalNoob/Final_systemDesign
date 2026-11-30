const { KafkaStreams } = require("kafka-streams");

const config = {
  noptions: {
    "metadata.broker.list": "localhost:9092",
    "group.id": "stream-group",
    "client.id": "node-streams-app",
  },
  tconf: {
    "auto.offset.reset": "earliest",
  },
};

const kafkaStreams = new KafkaStreams(config);
const stream = kafkaStreams.getKStream("signUp_user"); // source topic

// Stream processing: filter invalid messages, normalize email
stream
  .mapJSONConvenience()
  .filter((msg) => msg.email) // only valid messages
  .map((msg) => ({
    email: msg.email.toLowerCase(),
    name: msg.name || "Anonymous",
    processedAt: new Date().toISOString(),
  }));

// Send processed messages to a new topic
stream.to("signUp_user_processed");

stream.start().then(() => {
  console.log("✅ Kafka Stream started: signUp_user → signUp_user_processed");
});

// Graceful shutdown
process.on("SIGINT", async () => {
  await stream.close();
  console.log("✅ Kafka Stream stopped");
});
