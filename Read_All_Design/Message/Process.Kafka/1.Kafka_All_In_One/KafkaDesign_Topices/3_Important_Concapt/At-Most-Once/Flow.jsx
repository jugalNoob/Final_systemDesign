                 Write Flow (At-Most-Once)

                  Client
                     │
                     ▼
               Node.js API
                     │
     ┌───────────────┴────────────────┐
     │                                │
     ▼                                ▼
Redis Idempotency Check         Redis Distributed Lock
(GET requestId)                 (SET NX EX)
     │                                │
     └───────────────┬────────────────┘
                     │
                     ▼
             Store Data in Redis
             (Temporary/Fast Cache)
                     │
                     ▼
         Return Success (Optional)
                     │
                     ▼
             Kafka Producer
             acks = 0
                     │
                     ▼
              Kafka Broker
                     │
                     ▼
            Kafka Consumer
                     │
                     ▼
                 MongoDB