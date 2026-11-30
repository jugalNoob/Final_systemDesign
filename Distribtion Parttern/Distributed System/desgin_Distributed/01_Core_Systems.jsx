⚙️ 01_Core_Systems — Kafka + Redis
🔹 Kafka Architecture
Producer
   │
   ▼
┌───────────────┐
│   TOPIC       │
│───────────────│
│ Partition 1   │
│ Partition 2   │
│ Partition 3   │
└──────┬────────┘
       │
       ▼
   Consumers (Group)

🔹 Redis Caching
Client
  │
  ▼
Check Redis Cache
  │
  ├── HIT → Return ⚡
  │
  └── MISS
         │
         ▼
       Database
         │
         ▼
      Save in Redis