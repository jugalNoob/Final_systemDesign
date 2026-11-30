                ┌──────────────┐
                │   Client     │
                └──────┬───────┘
                       ▼
              ┌─────────────────┐
              │ API Gateway     │
              └──────┬──────────┘
                     ▼
        ┌────────────────────────────┐
        │ Node.js Cluster (Stateless)│
        └──────┬──────────┬──────────┘
               │          │
               ▼          ▼
        ┌──────────┐  ┌──────────────┐
        │  Redis   │  │ MongoDB      │
        │ Cluster  │  │ (Sharded)    │
        └────┬─────┘  └─────┬────────┘
             │               │
             │               ▼
             │        ┌──────────────┐
             │        │ Outbox Event │
             │        └─────┬────────┘
             │              ▼
             │     ┌──────────────────┐
             │     │ Change Stream    │
             │     └─────┬────────────┘
             │           ▼
             │     ┌──────────────┐
             │     │ Kafka Producer│
             │     └─────┬────────┘
             ▼           ▼
        ┌─────────────────────────┐
        │ Kafka Cluster (Topics)  │
        └──────────┬──────────────┘
                   ▼
        ┌─────────────────────────┐
        │ Consumer Group          │
        └──────────┬──────────────┘
                   ▼
        ┌─────────────────────────┐
        │ Downstream Services     │
        └─────────────────────────┘




        1. Client sends POST (signup / event)

2. API Server:
   ├ Check Idempotency (Redis)
   ├ Start Mongo Transaction
   ├ Insert User
   ├ Insert Outbox Event
   └ Commit

3. API responds immediately ✅

4. Change Stream listens to Outbox

5. Kafka Producer publishes event

6. Kafka distributes across partitions

7. Consumers process events
