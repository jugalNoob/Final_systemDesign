                ┌──────────────┐
                │    Client    │
                └──────┬───────┘
                       ▼
             ┌──────────────────┐
             │ API (Stateless)  │
             │  (Auto-scaled)   │
             └──────┬───────────┘
                    ▼
             ┌──────────────────┐
             │ Kafka Producer   │
             │ (Batch + Async)  │
             └──────┬───────────┘
                    ▼
     ╔══════════════════════════════════════╗
     ║        Kafka Cluster                ║
     ║  Topic Partitioning (200–500) 🔥    ║
     ║  Replication Factor = 3 🔥          ║
     ╚══════════════════════════════════════╝
        │           │            │
        ▼           ▼            ▼
   Partition1  Partition2   PartitionN
        │           │            │
        ▼           ▼            ▼
  ┌──────────┐ ┌──────────┐ ┌──────────┐
  │Consumer G1│ │Consumer G2│ │Consumer GN│
  └────┬─────┘ └────┬─────┘ └────┬─────┘
       ▼              ▼             ▼

         ┌────────────────────────────┐
         │ Write Buffer (Batch Layer) │
         │  (Queue + Bulk Writer)     │
         └────────────┬───────────────┘
                      ▼

        ╔══════════════════════════════╗
        ║     Cassandra Cluster        ║
        ║  Sharding (Partition Key) 🔥 ║
        ║  Replication Factor = 3 🔥   ║
        ╚══════════════════════════════╝
           │           │            │
           ▼           ▼            ▼
      Node1       Node2        NodeN
     (Shard A)   (Shard B)    (Shard C)

                      │
                      ▼
        ┌────────────────────────────┐
        │ CDC (Change Data Capture)  │
        └────────────┬───────────────┘
                     ▼
        ╔══════════════════════════════╗
        ║  Kafka (Indexing Topic)      ║
        ╚══════════════════════════════╝
                     ▼
        ┌────────────────────────────┐
        │ Elasticsearch Cluster      │
        │ Shards + Replicas 🔥       │
        └────────────────────────────┘
