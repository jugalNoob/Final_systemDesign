                         CLIENT
                            │
                            ▼
                    Express / API Server
                            │
                            ▼
                     Controller / Service
                            │
              ┌─────────────┴─────────────┐
              │                           │
              ▼                           ▼
        Main MongoDB Data             Outbox Collection
          users/posts/...                 │
              │                           │
              └─────────────┬─────────────┘
                            │
                    SAME DB TRANSACTION
                            │
                            ▼
                    status = PENDING
                            │
                            ▼
                  ┌───────────────────┐
                  │   Outbox Worker   │
                  │ processOutbox()   │
                  └─────────┬─────────┘
                            │
                    findOneAndUpdate
                            │
                            ▼
                     status=PROCESSING
                            │
                 ┌──────────┴──────────┐
                 │                     │
                 ▼                     ▼
          USER_SIGNUP          SEND_WELCOME_EMAIL
                 │                     │
                 ▼                     ▼
              Kafka                  BullMQ
                 │                     │
                 ▼                     ▼
          Kafka Consumer          Email Worker
                 │                     │
                 ▼                     ▼
            Business DB          SMTP / Email API