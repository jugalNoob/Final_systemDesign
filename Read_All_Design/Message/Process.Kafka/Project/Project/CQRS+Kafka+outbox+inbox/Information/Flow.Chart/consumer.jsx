Producer
   |
   ▼
Outbox
   |
   ▼
Kafka Topic
   |
   ▼
Consumer
   |
   ├── Redis Check
   │       │
   │       └── Duplicate → Skip
   │
   ├── Inbox Create
   │       │
   │       └── Duplicate Key → Skip
   │
   ├── createUserService()
   │
   ├── Redis Cache
   │
   └── Success

Failure
   |
   ▼
DLQ