Write Flow (Create User / Log / Message)
Client
   │
   ▼
Node.js API
   │
   ├── Idempotency Check (Redis)
   │
   ├── Redis Lock
   │
   ▼
Redis Cache
   │
   ├── Store temporary data
   │
   └── ACK Response to Client
   │
   ▼
Kafka Producer
   │
   ▼
Kafka Topic
   │
   ▼
Kafka Consumer
   │
   ▼
MongoDB
Step 1: Idempotency

User sends:

{
  "requestId":"abc123",
  "message":"hello"
}

Check Redis:

GET idempotency:abc123

Exists?

YES -> Return old response
NO  -> Continue

Store:

SET idempotency:abc123 done EX 86400

This prevents duplicate requests.

Step 2: Redis Lock

Prevent concurrent writes.

SET lock:user:101 1 NX EX 5

If lock exists:

Request rejected

If lock acquired:

Continue processing
Step 3: Store First in Redis
HSET user:101

or

SET user:101 {...}

Fast memory write.

Latency:

~1 ms
Step 4: ACK = 0

Kafka Producer:

producer.send({
  topic:"logs",
  acks:0
})

Meaning:

Producer does not wait
for broker confirmation.

Fastest mode.

Tradeoff:

Possible message loss

which matches your requirement:

Loss acceptable
No duplicates
Step 5: Producer → Broker
Redis
  │
  ▼
Producer
  │
  ▼
Kafka Topic

Topic:

logs
 ├── Partition 0
 ├── Partition 1
 └── Partition 2

Key:

email

Same email always goes to same partition.

Ordering preserved.

Step 6: Consumer
Kafka Consumer

Consumes:

message.value

Stores to MongoDB:

await Logs.create(data)