What Producer Sends

Producer sends:

Events / Messages

Examples:

order created
payment success
user signup
email request
notification event
Important Concept

Producer does NOT send directly to consumer.

Producer sends to:

Kafka topic partitions

inside broker.

Consumers read later.

Partition Selection

Producer decides partition using:

key
hashing
round robin

Example:

key: "user1"

Kafka internally:

partition=hash(key)modpartitions

Real World Analogy
Producer

Like:

Person dropping letters into post office
Kafka Broker

Like:

Post office storing/sorting letters
Consumer

Like:

Person receiving letters