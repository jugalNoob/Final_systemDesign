                    Client
                      │
                      ▼
               Order Service
                      │
                      ▼
                   MongoDB
                      │
                      ▼
               Kafka Producer
                      │
                      ▼
                K A F K A          ← Fan-Out
                 /     |     \
                /      |      \
               ▼       ▼       ▼
      Notification  Inventory  Analytics
           │            │          │
           ▼            ▼          ▼
       BullMQ        BullMQ      BullMQ
           │            │          │
           ▼            ▼          ▼
        Worker       Worker      Worker
           │            │          │
           └──────►  MongoDB  ◄────┘