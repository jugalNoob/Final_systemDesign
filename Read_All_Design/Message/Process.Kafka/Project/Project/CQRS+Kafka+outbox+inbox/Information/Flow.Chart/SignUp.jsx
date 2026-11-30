                    ┌─────────────────┐
                    │   Client/API    │
                    └────────┬────────┘
                             │
                             ▼
                ┌─────────────────────────┐
                │ Validate Request Body   │
                │ name, email             │
                └────────┬────────────────┘
                         │
                         ▼
                ┌─────────────────────────┐
                │ Idempotency Check       │
                │ Redis GET(idempotency)  │
                └────────┬────────────────┘
                         │
          ┌──────────────┴──────────────┐
          │                             │
          ▼                             ▼
   Already Exists                Not Exists
          │                             │
          ▼                             ▼
  Return 409                     Continue
 "Duplicate Request"
                                        │
                                        ▼
                ┌─────────────────────────┐
                │ Bloom Filter Check      │
                │ email:user@example.com  │
                └────────┬────────────────┘
                         │
                ┌────────┴────────┐
                │                 │
                ▼                 ▼
         Might Exist      Definitely Not Exist
                │                 │
                ▼                 │
      MongoDB findOne(email)      │
                │                 │
       ┌────────┴────────┐        │
       │                 │        │
       ▼                 ▼        │
 Email Exists      Email Missing  │
       │                 │        │
       ▼                 ▼        ▼
 Return 409         Continue  Continue
                                        │
                                        ▼
                ┌─────────────────────────┐
                │ Redis Distributed Lock  │
                │ SET NX EX               │
                └────────┬────────────────┘
                         │
          ┌──────────────┴──────────────┐
          │                             │
          ▼                             ▼
      Lock Failed                 Lock Acquired
          │                             │
          ▼                             ▼
    Return 429                    Continue
                                        │
                                        ▼
        ┌─────────────────────────────────────────┐
        │ MongoDB Transaction Start               │
        └─────────────────┬───────────────────────┘
                          │
                          ▼
                ┌─────────────────┐
                │ Create User     │
                │ users collection│
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Create Outbox   │
                │ status=PENDING  │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Commit TX       │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Save Idempotency│
                │ Redis SETEX     │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Update Bloom    │
                │ email + userId  │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Release Lock    │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Return 201      │
                └─────────────────┘


═══════════════════════════════════════════════
            BACKGROUND OUTBOX WORKER
═══════════════════════════════════════════════

                ┌─────────────────┐
                │ Every 5 Seconds │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Find PENDING    │
                │ Outbox Events   │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Mark PROCESSING │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Send To Kafka   │
                └────────┬────────┘
                         │
          ┌──────────────┴──────────────┐
          │                             │
          ▼                             ▼
       Success                      Failure
          │                             │
          ▼                             ▼
   Mark SENT                  retryCount++
                                    │
                                    ▼
                             status=PENDING
                                    │
                                    ▼
                             Retry Later


═══════════════════════════════════════════════
                 KAFKA FLOW
═══════════════════════════════════════════════

 User Signup
      │
      ▼
 Outbox Event
      │
      ▼
 Kafka Producer
      │
      ▼
 Topic: user-events
      │
      ▼
 Kafka Consumer
      │
      ├── Send Email
      ├── Audit Log
      ├── Analytics
      └── Notification#



      This is a realistic production flow that combines:

Redis Idempotency
Bloom Filter optimization
Redis Distributed Lock
MongoDB Transactions
Transactional Outbox Pattern
Kafka Event Streaming
Retry handling in workers