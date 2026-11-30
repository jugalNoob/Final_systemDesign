                    WRITE FLOW

Client
   │
   ▼
API
   │
   ├── Idempotency Key
   │
   ├── Redis Lock
   │
   ▼
Redis Cache
   │
   ▼
Kafka Producer (ACK=0)
   │
   ▼
Kafka Broker
   │
   ▼
Kafka Consumer
   │
   ▼
MongoDB


                    READ FLOW

Client
   │
   ▼
API
   │
   ▼
Redis Cache
   │
 ┌─┴─┐
 │Hit│
 └─┬─┘
   │
 Return

 Miss
   │
   ▼
MongoDB
   │
   ▼
Redis Update
   │
   ▼
Return


              BACKGROUND JOB

Cron Worker
     │
     ▼
MongoDB
     │
     ▼
Redis Refresh


              SORTING

Redis ZSET
(ZADD / ZRANGE)


              DUPLICATE PREVENTION

Idempotency Key
+
Redis Lock