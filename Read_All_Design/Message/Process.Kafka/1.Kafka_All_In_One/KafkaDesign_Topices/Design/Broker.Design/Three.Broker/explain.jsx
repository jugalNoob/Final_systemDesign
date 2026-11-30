3️⃣ Three Brokers + 3 Partitions + Replication

Configuration:

Topic = payment
Brokers = 3
Partitions = 3
Replication Factor = 3
Architecture
                  Kafka Cluster

      ┌────────────┐ ┌────────────┐ ┌────────────┐
      │ Broker1    │ │ Broker2    │ │ Broker3    │
      └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
Partition Assignment
Partition0
Leader  → Broker1
Replica → Broker2
Replica → Broker3


Partition1
Leader  → Broker2
Replica → Broker3
Replica → Broker1


Partition2
Leader  → Broker3
Replica → Broker1
Replica → Broker2
Full ASCII Design
                  Topic: payment
             Replication Factor = 3


┌──────────────────────────────────────┐
│             Partition0               │
├──────────────────────────────────────┤
│ Leader   → Broker1                   │
│ Replica  → Broker2                   │
│ Replica  → Broker3                   │
└──────────────────────────────────────┘


┌──────────────────────────────────────┐
│             Partition1               │
├──────────────────────────────────────┤
│ Leader   → Broker2                   │
│ Replica  → Broker3                   │
│ Replica  → Broker1                   │
└──────────────────────────────────────┘


┌──────────────────────────────────────┐
│             Partition2               │
├──────────────────────────────────────┤
│ Leader   → Broker3                   │
│ Replica  → Broker1                   │
│ Replica  → Broker2                   │
└──────────────────────────────────────┘
Producer Flow
Producer
    │
    ▼
Kafka chooses partition
    │
    ▼
Leader broker receives message
    │
    ▼
Followers replicate data
    │
    ▼
ISR confirms
    │
    ▼
ACK returned
Consumer Group Design
             Consumer Group

         ┌────────┬────────┬────────┐
         ▼        ▼        ▼

     Consumer1 Consumer2 Consumer3

         │        │        │
         ▼        ▼        ▼

     Partition0 Partition1 Partition2
Failure Example

Suppose:

Broker2 crashes ❌

Affected partition:

Partition1 Leader = Broker2

Kafka selects:

Broker3 becomes new leader ✅

because Broker3 already has replica copy.

Why 3 Brokers Is Best
✔ high availability
✔ replication safety
✔ load balancing
✔ fault tolerance
✔ scalable
✔ production ready
Full Production Architecture
                  Producer
                      │
                      ▼

        ┌──────────────────────────┐
        │       Kafka Cluster      │
        └──────────────────────────┘

         Broker1 Broker2 Broker3

          │        │        │
          ▼        ▼        ▼

     Partitions + Replication

          │
          ▼

      Consumer Groups

          │
          ▼

 Database / Analytics / Payments

 