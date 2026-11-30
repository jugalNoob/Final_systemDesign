Explanation:

Kafka is imported from kafkajs. It’s the official Node.js client for Kafka.

clientId – a name to identify your app in Kafka logs and metrics.

brokers – a list of Kafka broker addresses (your cluster nodes).

connectionTimeout – how long to wait before giving up on connecting.

Exporting the kafka instance allows you to reuse it for Producer, Consumer, and Admin instead of creating multiple connections.

Concept: This is like your main Kafka connection handle. All other operations (produce/consume/admin)