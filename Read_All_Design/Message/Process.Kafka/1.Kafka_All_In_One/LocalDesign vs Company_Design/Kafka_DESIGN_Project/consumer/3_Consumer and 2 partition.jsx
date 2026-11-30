If you have 1 partition and 3 consumers in the same consumer group, only one consumer can read that partition. The other two consumers will be idle.

Flow
                 Producer
                     │
                     ▼
               Topic: orders
                     │
                     ▼
               Partition 0
             ┌─────────────┐
             │ Offset 0     │
             │ Offset 1     │
             │ Offset 2     │
             │ Offset 3     │
             └─────────────┘
                     │
                     ▼
          Consumer Group: workers
      ┌──────────┬──────────┬──────────┐
      ▼          ▼          ▼
 Consumer 1  Consumer 2  Consumer 3
     │
     └── Reads Partition 0

Consumer 2 → Idle
Consumer 3 → Idle
Why?

Kafka has a rule:

One partition can be assigned to only one consumer within the same consumer group.

Since there is only 1 partition, Kafka can assign it to only 1 consumer.

Assignment
Partitions	Consumers	Result
1	1	Consumer 1 reads the partition
1	2	One consumer reads, one is idle
1	3	One consumer reads, two are idle
3	3	Each consumer gets one partition
5	3	Some consumers get multiple partitions


If Consumer 1 crashes

Kafka automatically rebalances:

Before:

Consumer 1 → Partition 0 ✅
Consumer 2 → Idle
Consumer 3 → Idle

Consumer 1 crashes...

After rebalance:

Consumer 2 → Partition 0 ✅
Consumer 3 → Idle

Kafka moves the partition to another available consumer in the same consumer group, allowing processing to continue.