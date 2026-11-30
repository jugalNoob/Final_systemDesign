          PRODUCERS
              │
              ▼
        ┌─────────────┐
        │   KAFKA      │
        │   CLUSTER    │
        └─────────────┘
        ┌─────┬─────┬─────┐
        │     │     │     │
   Broker1 Broker2 Broker3
        │     │     │
   ┌────┘     │     └────┐
   ▼          ▼          ▼
Partition0  Partition1  Partition2

              │
              ▼
      CONSUMER GROUP
     ┌──────┬──────┬──────┐
     │ C1   │ C2   │ C3   │
     └──────┴──────┴──────┘





                             ┌──────────────┐
                        │   Producers  │
                        │ (many apps)  │
                        └──────┬───────┘
                               │
                               ▼
        ┌──────────────────────────────────────────────┐
        │            KAFKA CLUSTER                     │
        │                                              │
        │  ┌────────────┐   ┌────────────┐   ┌────────────┐
        │  │ Broker 1   │   │ Broker 2   │   │ Broker 3   │
        │  │            │   │            │   │            │
        │  │ P0 Leader  │   │ P1 Leader  │   │ P2 Leader  │
        │  │ P1 Follower│   │ P2 Follower│   │ P0 Follower│
        │  │            │   │            │   │            │
        │  └────────────┘   └────────────┘   └────────────┘
        │                                              │
        │   Topic: orders (Partitioned + Replicated)   │
        │                                              │
        └──────────────┬──────────────┬───────────────┘
                       │              │
                       ▼              ▼
        ┌──────────────────┐   ┌──────────────────┐
        │ Consumer Group   │   │ Consumer Group   │
        │ (Service A)      │   │ (Service B)      │
        │                  │   │                  │
        │ C1 → Partition 0 │   │ C4 → Partition 0 │
        │ C2 → Partition 1 │   │ C5 → Partition 1 │
        │ C3 → Partition 2 │   │ C6 → Partition 2 │
        └──────────────────┘   └──────────────────┘
