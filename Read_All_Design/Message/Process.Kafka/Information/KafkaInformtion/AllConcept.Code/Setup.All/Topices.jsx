await admin.createTopics({
  topics: [{
    topic: 'user_analytics',
    numPartitions: 10, // Increase partitions for high volume
    replicationFactor: 2,
    config: {
      'retention.ms': '604800000' // 1 week retention
    }
  }]
});



| Property                                  | Explanation                                                                      | Why it matters                                                                                                                          |
| ----------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `topic: 'user_analytics'`                 | The name of the Kafka topic you are creating.                                    | Every Kafka event is sent to a topic. This topic will store **user analytics events**.                                                  |
| `numPartitions: 10`                       | Number of partitions in this topic.                                              | More partitions = higher **parallelism**. Multiple consumers can read different partitions at the same time, increasing throughput.     |
| `replicationFactor: 2`                    | Number of copies of each partition across Kafka brokers.                         | Ensures **fault tolerance**. If one broker fails, data is still available on another broker.                                            |
| `config: { 'retention.ms': '604800000' }` | Topic-level configuration. `retention.ms` defines how long Kafka keeps messages. | `604800000 ms` = 1 week. After 1 week, messages are automatically deleted. Useful to manage storage for **high-volume analytics data**. |



3️⃣ Why these settings are important in high-volume projects

1:: numPartitions: 10

Each partition is processed independently, so if you have 10 partitions, you can have up to 10 consumers in a consumer group reading in parallel.

This is key for analytics or logging systems where thousands of events per second are produced.



2::replicationFactor: 2

Protects against broker failures.

With 2 replicas, if one broker goes down, another has the data.

Important for critical analytics or user events.

3:: retention.ms: 604800000

Ensures old messages are automatically removed after 1 week.

Prevents Kafka cluster storage from growing indefinitely.

You can tune this depending on regulatory or business needs.




4️⃣ Real-world analogy:

Topic = Folder for events.

Partition = File inside the folder, can be processed separately.

Replication = Backup copy of the file on another server.

Retention = Time after which old files are deleted automatically.