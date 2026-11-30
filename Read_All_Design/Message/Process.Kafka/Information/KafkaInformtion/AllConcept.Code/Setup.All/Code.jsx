Admin Setup

async function init() {
  const admin = kafka.admin();
  await admin.connect();

  await admin.createTopics({
    topics: [
      {
        topic: 'signUp_user',
        numPartitions: 3,
        replicationFactor: 1,
         `config: { 'retention.ms': '604800000' }
      },
    ],
  });
}


Explanation:

kafka.admin() – creates a Kafka Admin client for cluster management tasks.

connect() – connects to the Kafka cluster.

createTopics() – ensures topics exist before producing messages.

numPartitions – splits the topic into multiple parallel streams; allows multiple consumers to process in parallel.

replicationFactor – how many copies of data Kafka keeps across brokers for fault tolerance.

Concept: Admin operations are like setup tasks: creating topics, checking cluster status, managing partitions.