Client
  ↓
Node API
  ↓
MongoDB (Transaction)
  ↓
Outbox Table
  ↓
Outbox Worker
  ↓
Kafka Producer
  ↓
Kafka Topic (3 partitions)
  ↓
Consumer Group
  ↓
Business Logic
  ↓
Redis (Idempotency check)
  ↓
DB / Services
  ↓
DLQ (if failure)
