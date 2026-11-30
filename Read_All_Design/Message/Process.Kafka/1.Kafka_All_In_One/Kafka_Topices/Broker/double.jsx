Important Understanding

Even if you provide ONE broker:

brokers: ['broker1:9092']

Kafka client can still discover other brokers automatically.

Because:

Broker-1 knows metadata about entire cluster
Difference Between Single Broker vs Multiple Brokers
1. Single Broker

Architecture:

Producer
   ↓
Broker-1
   ↓
Consumer

Problems:

single point of failure


if broker crashes → system down

no replication

no fault tolerance

not scalable

Example

brokers: ['broker1:9092']

If:

broker1 crashes

Then:

producers fail

consumers fail

messages unavailable



:::::::::::::::::::::::::::::::::::::::::::



2. Multiple Brokers (Distributed Kafka Cluster)

Architecture:

Broker-1
Broker-2
Broker-3

Now Kafka distributes partitions.

Example:

orders-topic

Partition-0 → Broker-1
Partition-1 → Broker-2
Partition-2 → Broker-3

Now load becomes distributed.

Replication

Kafka also copies data.

Example:

Partition-0

Leader  → Broker-1
Replica → Broker-2
Replica → Broker-3

If Broker-1 crashes:

Broker-2 becomes leader

System continues working.

That is:

high availability
fault tolerance
distributed architecture



