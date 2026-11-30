🚀 1M USER KAFKA SYSTEM DESIGN (NEXT LEVEL)
🧠 CORE IDEA

We split system into 5 scalable layers:

API Layer → Outbox Layer → Kafka Cluster → Consumer Layer → Data/Cache Layer



🧱 FULL ASCII ARCHITECTURE
                         ┌────────────────────────┐
                         │        CLIENT          │
                         │  1M Requests/min peak  │
                         └──────────┬─────────────┘
                                    │
                                    ▼
                 ┌────────────────────────────────────┐
                 │           LOAD BALANCER           │
                 └──────────┬───────────┬─────────────┘
                            │           │
                            ▼           ▼
         ┌────────────────────────┐  ┌────────────────────────┐
         │     NODE API CLUSTER   │  │     NODE API CLUSTER   │
         │  (Horizontal Scaling)  │  │  (Auto Scaling)        │
         └──────────┬─────────────┘  └──────────┬─────────────┘
                    │                           │
                    ▼                           ▼

        ┌──────────────────────────────────────────────┐
        │          MONGODB (PRIMARY + REPLICA)        │
        │                                              │
        │  Users Collection                           │
        │  Outbox Collection (PENDING EVENTS)         │
        └──────────────┬───────────────────────────────┘
                       │
                       ▼

        ┌──────────────────────────────────────────────┐
        │         OUTBOX SCHEDULER WORKER             │
        │  (Cron / Queue / Background Service)        │
        │                                              │
        │  - Reads PENDING events                     │
        │  - Marks IN_PROGRESS                       │
        │  - Sends to Kafka                          │
        └──────────────┬───────────────────────────────┘
                       │
                       ▼

        ┌──────────────────────────────────────────────┐
        │              KAFKA CLUSTER                  │
        │                                              │
        │  Topic: signUp_user                         │
        │  Partitions: 50+ (for 1M scale)            │
        │                                              │
        │  Key = email → same user → same partition   │
        └──────────────┬───────────────────────────────┘
                       │
        ┌──────────────┴──────────────┐
        ▼                             ▼

┌──────────────────────┐   ┌──────────────────────┐
│ CONSUMER GROUP A     │   │ CONSUMER GROUP B     │
│ (Signup Service)     │   │ (Analytics Service)  │
└─────────┬────────────┘   └─────────┬────────────┘
          │                           │
          ▼                           ▼

   ┌──────────────────────────────────────────┐
   │           CONSUMER PROCESSING           │
   │                                          │
   │  1. Parse message                       │
   │  2. Validate                           │
   │  3. Business logic                    │
   │  4. Idempotency check (Redis)        │
   └──────────────┬──────────────────────────┘
                  │
      ┌───────────┴────────────┐
      ▼                        ▼

┌───────────────┐     ┌──────────────────────┐
│   REDIS CACHE │     │      POSTGRES/MONGO  │
│               │     │                      │
│ Idempotency   │     │ Final User Data     │
│ Session Cache │     │ Analytics data      │
└──────┬────────┘     └──────────────────────┘
       │
       ▼

┌────────────────────────────┐
│        DLQ SYSTEM          │
│  signUp_user_DLQ topic     │
│  Retry + Manual Replay     │
└────────────────────────────┘
