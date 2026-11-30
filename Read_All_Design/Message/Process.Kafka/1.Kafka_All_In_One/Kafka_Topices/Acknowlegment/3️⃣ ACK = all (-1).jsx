ACK = ALL (acks=-1) in Apache Kafka

acks=all means:

Producer waits until Leader AND replicas
 safely store the message.

This is the safest ACK mode.

Easy Flow
Producer
    │
    │ send message
    ▼
Leader Broker
    │
    │ replicate message
    ▼
Follower Replicas
    │
    │ replicas confirm ✅
    ▼
Leader sends ACK to Producer ✅

Now producer knows:

✔ message saved safely
✔ replicas copied data
Real Example

Topic:

payments

Replication factor:

3

Architecture:

Broker1 = Leader
Broker2 = Replica
Broker3 = Replica
Full ASCII Flow
                 PAYMENT EVENT

                      Producer
                          │
                          ▼
               ┌─────────────────┐
               │ Broker1 Leader  │
               └────────┬────────┘
                        │
         Replicate Message To Followers
              ┌─────────┴─────────┐
              ▼                   ▼

      ┌──────────────┐    ┌──────────────┐
      │ Broker2      │    │ Broker3      │
      │ Replica      │    │ Replica      │
      └──────┬───────┘    └──────┬───────┘
             │                   │
             └────── ACK ✅──────┘
                        │
                        ▼
              Leader Sends ACK
                        │
                        ▼
                    Producer ✅
Important Meaning

Producer waits for:

✔ leader write
✔ replica synchronization
✔ ISR confirmation

before success response.

Why Is It Safe?

Suppose:

Broker1 crashes ❌

after ACK.

Still safe because:

Broker2 and Broker3 already copied data ✅

Kafka elects new leader:

Broker2 becomes new leader

No data loss.

Why Is It Slower?

Because producer waits for:

network replication
disk writes
replica confirmation

This adds extra time.

Real Use Cases

Best for:

✔ payments
✔ banking
✔ wallet systems
✔ inventory systems
✔ financial transactions
✔ critical business events

Where losing data is unacceptable.

Compare All ACK Modes

| ACK Mode   | Waits For        | Safety  | Speed   |
| ---------- | ---------------- | ------- | ------- |
| `acks=0`   | nobody           | Low     | Fastest |
| `acks=1`   | leader only      | Medium  | Fast    |
| `acks=all` | all ISR replicas | Highest | Slowest |


Important ISR Meaning

With:

acks: "all"

Kafka waits for:

ISR replicas only

ISR means:

In-Sync Replicas

These replicas are fully synchronized with leader.

Easy Failure Example
ACK = 1
Leader saves
Leader crashes before replication ❌
Data lost
ACK = ALL
Leader saves
Replicas save
ACK sent
Leader crashes ❌
Replicas still have data ✅
Easy Interview Answer

In acks=all, the Kafka producer waits until the leader and all in-sync replicas store the message before acknowledgment is returned.
This provides the highest reliability and prevents data loss during broker failure, but it is slower because replication takes time.
