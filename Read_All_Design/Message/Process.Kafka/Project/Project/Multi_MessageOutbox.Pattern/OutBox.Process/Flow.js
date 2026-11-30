MongoDB Transaction
       │
       ▼
   Outbox
   PENDING
       │
       ▼
processOutbox()
       │
       ▼
   PROCESSING
       │
       ├───────────────┐
       │               │
       ▼               ▼
 USER_SIGNUP    SEND_WELCOME_EMAIL
       │               │
       ▼               ▼
    Kafka           BullMQ
       │               │
       ▼               ▼
   Consumer       Email Worker
       │               │
       └───────┬───────┘
               ▼
             SENT