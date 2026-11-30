🚀 07_Projects — (MOST IMPORTANT)
🔥 Event-Driven System
Client
  │
  ▼
API Server
  │
  ▼
Kafka Topic
  │
  ▼
Worker
  │
  ▼
Database

🌐 Multi-Region Project
User → Geo Routing
   │
   ▼
Nearest Region
   │
   ▼
DB Write → Replicate → Other Region

👑 Spanner-Like System
Client
  │
  ▼
Region Router
  │
  ▼
Shard Router
  │
  ▼
Leader Node
  │
  ├── Followers (Replication)
  │
  ├── Timestamp (Ordering)
  │
  └── Commit System
