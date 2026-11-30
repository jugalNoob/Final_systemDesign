const consumer = kafka.consumer({ groupId: "signup-group" });
await consumer.connect();
await consumer.subscribe({ topic: "signUp_user", fromBeginning: true });

await consumer.run({
  eachMessage: async ({ topic, partition, message }) => {
    const data = JSON.parse(message.value.toString());
    console.log(data);
  }
});



Explanation:

kafka.consumer({ groupId }) – creates a Consumer in a consumer group.

Consumer groups allow multiple consumers to share the load of a topic’s partitions.

subscribe() – chooses the topic and whether to start from the beginning or latest offset.

run({ eachMessage }) – callback runs for every incoming message.

message.key & message.value – key is optional (for partitioning), value is the payload.

Concepts:

Consumer Group: Kafka guarantees that each partition is consumed by only one consumer in the group, providing scalability.

Offset: Tracks where a consumer left off. Kafka stores it, so if a consumer crashes, it can resume.

eachMessage: This is your event handler for processing incoming messages.