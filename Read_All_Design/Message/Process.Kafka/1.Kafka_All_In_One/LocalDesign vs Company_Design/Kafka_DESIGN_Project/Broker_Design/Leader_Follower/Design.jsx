With Replication

Suppose you have 3 brokers and a replication factor of 3.

                    Kafka Cluster

        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Broker 1 │  │ Broker 2 │  │ Broker 3 │
        └──────────┘  └──────────┘  └──────────┘

Partition 0
Leader  ───────────► Broker 1
Follower ──────────► Broker 2
Follower ──────────► Broker 3

Partition 1
Leader  ───────────► Broker 2
Follower ──────────► Broker 1
Follower ──────────► Broker 3

Partition 2
Leader  ───────────► Broker 3
Follower ──────────► Broker 1
Follower ──────────► Broker 2
Message Flow
Producer
   │
   ▼
Partition 0 Leader (Broker 1)
   │
   ├── Store message
   ├── Replicate to Broker 2
   └── Replicate to Broker 3
   │
   ▼
Consumer reads from Leader

The followers do not serve reads or writes in normal Kafka operation. They only keep copies of the data.

If the Leader Fails

Suppose Broker 1 crashes.

Before:

Partition 0

Leader   → Broker 1
Follower → Broker 2
Follower → Broker 3

After Broker 1 fails:

Partition 0

Leader   → Broker 2   ✅ (New Leader)
Follower → Broker 3
Broker 1 → Down

Kafka automatically elects one of the in-sync followers as the new leader.

Summary
A partition has only one leader at any time.
Producers write to the leader.
Consumers read from the leader.
Followers replicate the leader's data for fault tolerance.
If the leader broker fails, Kafka promotes an in-sync follower to become the new leader, and producers/consumers continue working with the new leader.