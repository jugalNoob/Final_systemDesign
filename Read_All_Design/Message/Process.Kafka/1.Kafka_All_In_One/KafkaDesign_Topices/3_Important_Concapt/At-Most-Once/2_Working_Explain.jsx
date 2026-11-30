Step 1 — Redis Idempotency

Client sends

{
  "requestId": "abc123",
  "message": "hello"
}

Check Redis

GET idempotency:abc123

If found

Return previous response

Otherwise

SET idempotency:abc123 done EX 86400

Purpose

Prevent duplicate API requests.
Same request ID is processed only once.
Step 2 — Redis Lock

Acquire a distributed lock

SET lock:user:101 1 NX EX 5

If lock exists

Another request is already processing.

If lock acquired

Continue.

Purpose

Prevent concurrent writes for the same user.
Step 3 — Store in Redis

Example

SET user:101 {...}

or

HSET user:101

Redis latency is typically around

~1 ms

Purpose

Fast temporary storage before asynchronous processing.
Step 4 — Kafka Producer (acks = 0)
await producer.send({
    topic: "logs",
    messages: [{ value: JSON.stringify(data) }],
    acks: 0
});

Meaning

Producer

↓

Sends message

↓

Does NOT wait for Kafka acknowledgement

↓

Continues immediately

Advantages

Very fast
Lowest latency

Disadvantages

If the broker crashes immediately after receiving the request, the producer will never know.
The message can be lost.

This is exactly why this fits an At-Most-Once design.

Step 5 — Kafka Partitioning
logs

Partition 0
Partition 1
Partition 2

Producer uses

key: email

Example

abc@gmail.com

Always hashes to the same partition.

Benefits

Ordering is preserved for that key.
Events from the same user remain in sequence.
Step 6 — Consumer

Consumer receives

const data = JSON.parse(message.value);

await Logs.create(data);

Since this is At-Most-Once, there is:

❌ No Inbox Pattern
❌ No retry mechanism
❌ No Outbox Pattern
❌ No database transaction with Kafka

If the consumer crashes before writing to MongoDB, that message is lost.