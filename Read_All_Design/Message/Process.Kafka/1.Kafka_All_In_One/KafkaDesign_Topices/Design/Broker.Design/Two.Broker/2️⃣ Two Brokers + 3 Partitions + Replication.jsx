2️⃣ Two Brokers + 3 Partitions + Replication

Configuration:

Topic = payment
Brokers = 2
Partitions = 3
Replication Factor = 2
Architecture
                 Kafka Cluster

         ┌────────────┐    ┌────────────┐
         │ Broker1    │    │ Broker2    │
         └─────┬──────┘    └─────┬──────┘


Partition0
────────────
Leader  → Broker1
Replica → Broker2


Partition1
────────────
Leader  → Broker2
Replica → Broker1


Partition2
────────────
Leader  → Broker1
Replica → Broker2
ASCII Full Design
                 Topic: payment


┌─────────────────────────────────┐
│         Partition0              │
├─────────────────────────────────┤
│ Leader  → Broker1               │
│ Replica → Broker2               │
└─────────────────────────────────┘


┌─────────────────────────────────┐
│         Partition1              │
├─────────────────────────────────┤
│ Leader  → Broker2               │
│ Replica → Broker1               │
└─────────────────────────────────┘


┌─────────────────────────────────┐
│         Partition2              │
├─────────────────────────────────┤
│ Leader  → Broker1               │
│ Replica → Broker2               │
└─────────────────────────────────┘
Message Flow

Suppose payment event goes to Partition1:

Producer
    │
    ▼
Leader = Broker2
    │
    ▼
Replica Copy → Broker1
Failure Scenario

Suppose:

Broker2 crashes ❌

Kafka promotes replica:

Broker1 becomes new leader

System still works.

Benefits
✔ replication safety
✔ failover
✔ better availability
✔ safer than single broker
Limitation

Still only 2 brokers.

If both crash:

❌ data unavailable