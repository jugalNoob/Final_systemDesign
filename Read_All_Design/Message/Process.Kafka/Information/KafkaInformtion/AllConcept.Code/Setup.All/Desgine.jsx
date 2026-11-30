               Kafka Cluster
        ┌─────────────────────────┐
        │  Topic: user_analytics  │
        │  Partitions: 10         │
        │  Replication: 2         │
        │  Retention: 1 week      │
        └───────────┬────────────┘
                    │
  ┌─────────────────┼─────────────────┐
  │                 │                 │
  ▼                 ▼                 ▼
Partition 0       Partition 1       Partition 2  ... Partition 9
  │                 │                 │
  │                 │                 │
  ┌───────────┐     ┌───────────┐     ┌───────────┐
  │ Replica A │     │ Replica A │     │ Replica A │
  │ Broker 1  │     │ Broker 1  │     │ Broker 1  │
  └───────────┘     └───────────┘     └───────────┘
  ┌───────────┐     ┌───────────┐     ┌───────────┐
  │ Replica B │     │ Replica B │     │ Replica B │
  │ Broker 2  │     │ Broker 2  │     │ Broker 2  │
  └───────────┘     └───────────┘     └───────────┘

Retention: Each message in the partitions will be kept for 1 week (604800000 ms).
After that, Kafka automatically deletes old messages.





✅ Key Takeaways from the Diagram:

Partitions allow parallel processing → each consumer in a group can read from a different partition.

Replication ensures fault tolerance → even if Broker 1 fails, Replica B on Broker 2 keeps data safe.

Retention automatically deletes old messages → storage is managed for high-volume topics.



✅ Key Takeaways from the Diagram:

Partitions allow parallel processing → each consumer in a group can read from a different partition.

Replication ensures fault tolerance → even if Broker 1 fails, Replica B on Broker 2 keeps data safe.

Retention automatically deletes old messages → storage is managed for high-volume topics.