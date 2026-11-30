Kafka Leader and Replica Decision — Full Easy Example

Using Apache Kafka

Suppose you have:

Topic Name = payment
Partitions = 3
Replication Factor = 3

Brokers:
Broker1
Broker2
Broker3
Step 1️⃣ Topic Creation

When topic is created:

payment

Kafka controller automatically distributes:

✔ leaders
✔ replicas
✔ partitions

across brokers.

Step 2️⃣ Partition Assignment

Kafka may create something like this:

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



::::::::::::::::::::::: -------------:::::::::::::::


Full ASCII Design
                Topic: payment
        Replication Factor = 3


┌─────────────────────────────────────┐
│            Partition-0              │
├─────────────────────────────────────┤
│ Leader   → Broker1                  │
│ Replica  → Broker2                  │
│ Replica  → Broker3                  │
└─────────────────────────────────────┘


┌─────────────────────────────────────┐
│            Partition-1              │
├─────────────────────────────────────┤
│ Leader   → Broker2                  │
│ Replica  → Broker3                  │
│ Replica  → Broker1                  │
└─────────────────────────────────────┘


┌─────────────────────────────────────┐
│            Partition-2              │
├─────────────────────────────────────┤
│ Leader   → Broker3                  │
│ Replica  → Broker1                  │
│ Replica  → Broker2                  │
└─────────────────────────────────────┘
Important Meaning

Leader is decided:

PER PARTITION

NOT for whole topic.



:: So Broker Roles Become

| Broker  | Role                   |
| ------- | ---------------------- |
| Broker1 | Leader for Partition0  |
| Broker1 | Replica for Partition1 |
| Broker1 | Replica for Partition2 |




| Broker  | Role                   |
| ------- | ---------------------- |
| Broker3 | Leader for Partition2  |
| Broker3 | Replica for Partition0 |
| Broker3 | Replica for Partition1 |





Why Kafka Does This

To balance load evenly.

Otherwise:

One broker overloaded ❌
Other brokers idle ❌

Balanced leaders improve:

✔ throughput
✔ scalability
✔ CPU usage
✔ network usage
Message Flow Example

Suppose producer sends:

Payment Event
UserId = 10

Kafka chooses:

Partition1

because of hashing/key selection.

Now flow becomes:

Producer
    │
    ▼
Leader Broker2
    │
    ├────────► Broker1 Replica
    │
    └────────► Broker3 Replica
With ACK = ALL

Flow:

1️⃣ Leader Broker2 stores message
2️⃣ Broker1 copies message
3️⃣ Broker3 copies message
4️⃣ ISR confirms
5️⃣ ACK returned to producer
If Leader Crashes

Suppose:

Partition1 Leader = Broker2 ❌ crashes

Kafka checks ISR.

Example:

ISR = [Broker1, Broker3]

Kafka selects new leader:

Broker1 becomes new leader ✅

System continues working.

Who Decides All This?

Kafka Controller Broker.

Controller manages:

✔ partition assignment
✔ leader election
✔ replica management
✔ failover
Important Real Production Rule

Leader handles:

✔ producer writes
✔ consumer reads

Followers only:

copy data from leader
Easy Real-Life Analogy

Think of:

Leader = main notebook
Replicas = copied notebooks

For each partition:

One main notebook
Other backup notebooks

If main notebook lost:

Best backup becomes new main notebook
Easy Interview Answer

Kafka assigns leaders and replicas per partition automatically.
With 3 brokers and 3 partitions, each partition gets one leader and follower replicas on other brokers.
One broker can be leader for one partition and replica for another partition to balance load across the cluster.

