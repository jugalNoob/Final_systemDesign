Step 1 — Producer
await producer.send({
    topic: "users",
    messages: [
        {
            key: user.email,
            value: JSON.stringify(user)
        }
    ],
    acks: -1,
    retries: 5
});

Why acks = -1?

Producer
    │
    ▼
Leader writes
    │
Follower 1 writes
    │
Follower 2 writes
    │
ACK sent

If any required replica hasn't stored the message, the producer doesn't receive success.

This greatly reduces the chance of message loss.

Step 2 — Kafka Stores the Event
users

Partition 0
Partition 1
Partition 2

Using

key: email

ensures every event for the same user goes to the same partition, preserving order.

Step 3 — Consumer

Consumer polls messages.

Kafka

↓

Consumer

↓

MongoDB

Example

await Users.create(data);
Step 4 — Commit Offset Only After Success

Correct flow:

try {

    await Users.create(data);

    await consumer.commitOffsets(...);

}
catch(err){

    // Don't commit

}

This is the most important rule.

If MongoDB succeeds:

MongoDB ✓

↓

Commit Offset ✓

If MongoDB fails:

MongoDB ✗

↓

Offset NOT committed

↓

Kafka redelivers later
Failure Example
Consumer crashes before MongoDB
Consumer

↓

Received message

↓

Crash

Offset wasn't committed.

Kafka sends the message again after restart.

No data loss.

MongoDB is temporarily down
Consumer

↓

MongoDB

↓

Connection Error

Offset isn't committed.

Kafka retries delivery later.

Again,

No data loss.

Network failure after MongoDB write

Suppose:

MongoDB Insert ✓

↓

Consumer crashes

↓

Offset NOT committed

Kafka redelivers the message.

Now MongoDB receives the same event again.

User A

↓

Insert

↓

Insert Again

Result:

✅ No data loss
⚠️ Possible duplicate

This is exactly what At-Least-Once guarantees.