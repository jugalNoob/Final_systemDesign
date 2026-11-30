Yes. You're describing a common Kafka cluster setup. Let me explain it clearly.

Example: 3 Brokers, 3 Partitions, Replication Factor = 3

Suppose you have 3 Kafka brokers.

Broker-1
Broker-2
Broker-3

You create a topic with:

Partitions = 3
Replication Factor = 3

Kafka distributes the partition 
leaders and followers like this:

                Topic: Orders

             Leader       Followers

Partition-0   Broker-1    Broker-2, Broker-3

Partition-1   Broker-2    Broker-1, Broker-3

Partition-2   Broker-3    Broker-1, Broker-2

Notice that each broker is 
the leader for one partition.

Visual Diagram
                  Kafka Cluster

+----------------+----------------+----------------+
|    Broker-1    |    Broker-2    |    Broker-3    |
|                |                |                |
| P0 (Leader)    | P1 (Leader)    | P2 (Leader)    |
| P1 (Follower)  | P0 (Follower)  | P0 (Follower)  |
| P2 (Follower)  | P2 (Follower)  | P1 (Follower)  |
+----------------+----------------+----------------+

Every partition exists on all three brokers because the replication factor is 3.

Now create 3 Consumers

Suppose all consumers are in the same consumer group.

Consumer A
Consumer B
Consumer C

Kafka assigns partitions like this:

Consumer A → Partition-0

Consumer B → Partition-1

Consumer C → Partition-2
Who do consumers read from?

Consumers always read from the leader replica.

Consumer A
      │
      ▼
Partition-0 Leader (Broker-1)

Consumer B
      │
      ▼
Partition-1 Leader (Broker-2)

Consumer C
      │
      ▼
Partition-2 Leader (Broker-3)

Consumers do not read from follower replicas during normal operation.

What do followers do?

Followers continuously copy data from the leader.

Producer
    │
    ▼
Broker-1 (Leader P0)
    │
    ├────────► Broker-2 (Follower)
    │
    └────────► Broker-3 (Follower)

This keeps all replicas synchronized.

What happens if Broker-1 crashes?

Before:

P0 Leader → Broker-1
Followers → Broker-2, Broker-3

After Broker-1 fails:

P0 Leader → Broker-2
Follower  → Broker-3

Kafka automatically elects one of the in-sync follower replicas as the new leader.

Consumers reconnect to the new leader automatically and continue consuming.

Can Kafka create 3 partitions on different brokers?

Yes. In your example, Kafka can assign:

Broker-1 → Leader of Partition-0

Broker-2 → Leader of Partition-1

Broker-3 → Leader of Partition-2

This spreads the load across the cluster.

Interview Summary
3 Brokers
3 Partitions
Replication Factor = 3
3 Consumers (same consumer group)

Leader Distribution

Broker-1 → Leader of P0
Broker-2 → Leader of P1
Broker-3 → Leader of P2

Consumer A → P0
Consumer B → P1
Consumer C → P2

✔ Consumers read only from leaders.
✔ Followers replicate data from leaders.
✔ If a leader broker fails, a follower becomes the new leader automatically.

This leader distribution is the preferred design because it balances network traffic and processing across all brokers instead of making a single broker handle every partition leader.