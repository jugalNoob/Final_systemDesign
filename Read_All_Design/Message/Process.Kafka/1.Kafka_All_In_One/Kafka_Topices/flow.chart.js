1. Producer sends message
2. Broker stores message on disk
3. Message goes into partition
4. Consumer reads message
5. Offset updates

Producer sends events
        ↓
Kafka stores messages with offsets
        ↓
Consumer reads offset 0 → 100
        ↓
Kafka stores committed offset = 100
        ↓
Consumer crashes
        ↓
Consumer restarts
        ↓
Continues from offset 101




Important Final Concept


Producer decides:

which partition
which broker leader
batching
retries


Broker does:

store messages
replicate data
manage offsets


Consumer does:

read messages
process events
commit offsets

That separation is why Kafka scales extremely well.#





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