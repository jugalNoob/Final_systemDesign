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
