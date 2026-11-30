What is ISR in Apache Kafka?

ISR means:

In-Sync Replicas

Simple meaning:

Replicas that are fully updated with the leader broker.

These replicas have almost the same data as leader.

Easy Example

Suppose:
+
Topic = payments
Partition = 0
Replication Factor = 3

Architecture:

Broker1 = Leader
Broker2 = Replica
Broker3 = Replica
Normal Working
Leader Offset = 100
Broker2 Offset = 100 ✅
Broker3 Offset = 100 ✅

All replicas fully synced.

So ISR becomes:

ISR = [Broker1, Broker2, Broker3]
ASCII Design
               Partition-0

         ┌──────────────────┐
         │ Broker1 Leader   │
         │ Offset = 100     │
         └────────┬─────────┘
                  │
         ┌────────┴────────┐
         ▼                 ▼

 ┌────────────────┐ ┌────────────────┐
 │ Broker2        │ │ Broker3        │
 │ Replica        │ │ Replica        │
 │ Offset = 100 ✅│ │ Offset = 100 ✅│
 └────────────────┘ └────────────────┘

 ISR = [1,2,3]
What If One Replica Becomes Slow?

Example:

Leader Offset = 100
Broker2 Offset = 100 ✅
Broker3 Offset = 95 ❌

Broker3 is behind.

Kafka removes it from ISR.

Now:

ISR = [Broker1, Broker2]

Because Broker3 is not fully synced.

Why ISR Is Important?

ISR protects data safety.

Kafka chooses new leader ONLY from ISR replicas.

Crash Example

Suppose:

Broker1 Leader crashes ❌

Kafka selects:

Broker2 as new leader ✅

because Broker2 was fully synced.

Why Not Choose Out-of-Sync Replica?

Because it may miss latest messages.

Example:

Broker3 Offset = 95
Leader Offset = 100

Missing:

96,97,98,99,100

Choosing Broker3 may lose data.

ISR and ACK=ALL

When using:

acks: "all"

Producer waits for:

all ISR replicas

to save data.

This gives high reliability.

Easy Flow
Producer sends message
        │
        ▼
Leader stores message
        │
        ▼
ISR replicas copy message
        │
        ▼
ISR confirms
        │
        ▼
ACK returned to producer
Real-World Meaning

ISR helps Kafka provide:

✔ fault tolerance
✔ replication safety
✔ leader election
✔ durability
✔ high availability
Easy Analogy

Think of ISR like:

Students copying same notebook

Leader:

Main student writing notes

ISR replicas:

Students whose notebooks are fully updated

Slow student:

Notebook missing pages ❌

removed from ISR.

Easy Interview Answer

ISR means In-Sync Replicas.
These are follower replicas that are fully synchronized with the leader broker.
Kafka uses ISR for safe replication and leader election.
With acks=all, Kafka waits for all ISR replicas before confirming the message.