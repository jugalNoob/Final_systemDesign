                ┌──────────────┐
                │   Client     │
                └──────┬───────┘
                       │ POST /signup
                       ▼
            ┌─────────────────────┐
            │ Command API Layer   │
            │ Express Controller  │
            └──────┬──────────────┘
                   │
                   ▼
        ┌──────────────────────────┐
        │ MongoDB (Write Side)     │
        │ - users collection       │
        │ - outbox collection      │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Outbox Worker (Polling)  │
        │ - reads PENDING events   │
        │ - marks PROCESSING      │
        └─────────┬────────────────┘
                  │
                  ▼
        ┌──────────────────────────┐
        │ Kafka Producer           │
        │ (initProducer singleton) │
        └─────────┬────────────────┘
                  ▼
        ┌──────────────────────────┐
        │ Kafka Topic              │
        │ signUp_user              │
        └─────────┬────────────────┘
                  ▼
        ┌──────────────────────────┐
        │ Kafka Consumer Group     │
        │ signup-group             │
        └─────────┬────────────────┘
                  │
      ┌───────────┴────────────┐
      ▼                        ▼
┌──────────────┐     ┌─────────────────┐
│ Redis Cache   │     │ Inbox Collection│
│ Dedup keys    │     │ (eventId unique)│
└──────────────┘     └─────────────────┘
                  │
                  ▼
        Business Processing Layer
        (createUserService / side effects)