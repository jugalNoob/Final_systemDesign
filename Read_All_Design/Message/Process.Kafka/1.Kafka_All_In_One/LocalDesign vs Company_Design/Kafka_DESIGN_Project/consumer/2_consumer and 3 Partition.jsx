                    Producer
                        │
                        ▼
                  Topic: orders
                        │
      ┌─────────────────┼─────────────────┐
      ▼                 ▼                 ▼
  Partition 0      Partition 1      Partition 2
  Offset 0          Offset 0         Offset 0
  Offset 1          Offset 1         Offset 1
  Offset 2          Offset 2         Offset 2
      │                 │                 │
      └──────────┬──────┴──────────┬──────┘
                 │                 │
         Consumer Group: workers
                 │
        ┌────────┴────────┐
        ▼                 ▼
   Consumer 1        Consumer 2
   │                 │
   ├── Partition 0   ├── Partition 1
   └── Partition 2


   What happens?
There are 3 partitions.
There are 2 consumers in the same consumer group.
Kafka assigns each partition to only one consumer.

Example assignment:

Consumer	Partitions
Consumer 1	Partition 0, Partition 2
Consumer 2	Partition 1

So:

Consumer 1 reads messages from Partition 0 and Partition 2.
Consumer 2 reads messages from Partition 1.


Important rules

✅ One partition can be read by only one consumer in the same consumer group.
✅ One consumer can read multiple partitions.
✅ Kafka automatically balances the partitions among consumers.

If you had:

3 Partitions + 3 Consumers → each consumer gets 1 partition.
3 Partitions + 4 Consumers → 1 consumer stays idle because there are only 3 partitions.
3 Partitions + 2 Consumers → 1 consumer gets 2 partitions, the other gets 1 partition.