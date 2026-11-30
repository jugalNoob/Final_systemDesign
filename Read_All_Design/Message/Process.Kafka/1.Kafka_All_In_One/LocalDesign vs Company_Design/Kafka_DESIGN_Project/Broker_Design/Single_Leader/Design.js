In Kafka, each partition has exactly one leader. This is called the Partition Leader (not "broker single leader").

Simple Design
                 Producer
                     │
                     ▼
              Topic: orders
                     │
      ┌──────────────┼──────────────┐
      ▼              ▼              ▼
 Partition 0     Partition 1     Partition 2
    Leader           Leader          Leader
      │                │               │
      ▼                ▼               ▼
 Broker 1         Broker 2        Broker 3

Here:

Partition 0 Leader is on Broker 1
Partition 1 Leader is on Broker 2
Partition 2 Leader is on Broker 3

The producer and consumer always communicate with the leader for that partition.